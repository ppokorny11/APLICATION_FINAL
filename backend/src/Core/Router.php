<?php
namespace App\Core;

use App\Middleware\AuthMiddleware;

class Router
{
    private array $routes = [];

    public function add($method, $path, $handler, $middleware = [])
    {
        // /users/{id} → regex
        $pattern = preg_replace('#\{[\w]+\}#', '([^/]+)', $path);
        $pattern = "#^" . $pattern . "$#";

        $this->routes[$method][] = [
            'pattern' => $pattern,
            'handler' => $handler,
            'middleware' => $middleware
        ];
    }

    public function get($path, $handler, $middleware = [])
    {
        $this->add('GET', $path, $handler, $middleware);
    }

    public function post($path, $handler, $middleware = [])
    {
        $this->add('POST', $path, $handler, $middleware);
    }

    public function put($path, $handler, $middleware = [])
    {
        $this->add('PUT', $path, $handler, $middleware);
    }

    public function delete($path, $handler, $middleware = [])
    {
        $this->add('DELETE', $path, $handler, $middleware);
    }

    public function run()
    {
        // update last activity
        $userId = AuthMiddleware::handle();

        $method = $_SERVER['REQUEST_METHOD'];
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        // 🔥 KLÍČOVÉ: najdi začátek /api
        $apiPos = strpos($uri, '/api');

        if ($apiPos !== false) {
            $uri = substr($uri, $apiPos);
        }

        // fallback když by nebylo /api
        $uri = rtrim($uri, '/') ?: '/';

        $routes = $this->routes[$method] ?? [];

        foreach ($routes as $route) {
            if (preg_match($route['pattern'], $uri, $matches)) {

                array_shift($matches); // odstraní celý match

                // middleware
                foreach ($route['middleware'] as $middleware) {
                    if (is_array($middleware)) {
                        [$class, $param] = $middleware;
                        $class::handle($param);
                    } else {
                        $middleware::handle();
                    }
                }

                [$class, $methodName] = $route['handler'];

                if (!class_exists($class)) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Controller not found']);
                    return;
                }

                $controller = new $class();

                if (!method_exists($controller, $methodName)) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Method not found']);
                    return;
                }

                return call_user_func_array([$controller, $methodName], $matches);
            }
        }

        http_response_code(404);
        echo json_encode(['error' => 'Not found']);
    }
}