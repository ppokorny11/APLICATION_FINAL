<?php

$content = "
<h2>Váš účet byl vytvořen</h2>

<p>
Aby jste získali přístup do aplikace, musíte aktivovat Vaši emailovou adresu a nastavit nové přístupové heslo.
<br/><br />
Pro nastavení hesla klikněte na odkaz:
</p>
<br />
<p>
  <a href='$resetLink'>
   <b>Aktivace emailu a nastavení hesla</b>
  </a>
</p>
<br />
<p>Odkaz je platný 1 hodinu.</p>
";

$title = "Vytvořen nový uživatel";

require __DIR__ . '/layout.php';

