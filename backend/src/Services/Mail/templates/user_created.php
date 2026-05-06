<?php

$content = "
<h2>Váš účet byl vytvořen</h2>

<p>Pro nastavení hesla klikněte na odkaz:</p>

<p>
  <a href='$resetLink'>
    Nastavit heslo
  </a>
</p>

<p>Odkaz je platný 1 hodinu.</p>
";

$title = "Vytvořen nový uživatel";

require __DIR__ . '/layout.php';

