<?php

$content = "<h2>Informativní e-mail o servisní objednávce</h2>";
$content .= "<p>Byla vytvořena nebo upravena servisní objednávka. Prosím, zkontrolujte detaily níže:</p>";

$content .= "<ul>";
$content .= "<li><strong>Stanice:</strong>";
$content .= "<ul>";
$content .= "<li><strong>ID Stanice:</strong> " . $serviceData['station_id'] . "</li>";
$content .= "<li><strong>Označení stanice:</strong> " . $serviceData['oznaceni_stanice'] . "</li>";
$content .= "<li><strong>Obec:</strong> " . $serviceData['obec'] . " <strong>PSČ:</strong> " . $serviceData['psc'] . "</li>";
$content .= "<li><strong>Oblast:</strong> " . $serviceData['oblast'] . "</li>";
$content .= "<li><strong>Adresa:</strong> " . $serviceData['ulice'  ] . " " . $serviceData['cislo_popisne'] . "</li>";
$content .= "</ul>";
$content .= "</li>";
$content .= "<li><strong>Typ:</strong> " . $serviceData['service_type'] . "</li>";
$content .= "<li><strong>Technik:</strong> " . $serviceData['first_name'] . " " . $serviceData['surname'] . " (Email: " . $serviceData['email'] . ")</li>";
$content .= "<li><strong>Priorita:</strong> " . $serviceData['priority'] . "</li>";
$content .= "<li><strong>Stav:</strong> " . $serviceData['status'] . "</li>";
$content .= "<li><strong>Popis:</strong> " . $serviceData['subject'] . "</li>";
$content .= "<li><strong>Poznámka:</strong> " . $serviceData['description'] . "</li>";
$content .= "</ul>";

$title = "Informativní e-mail o servisní objednávce";

require __DIR__ . '/layout.php';