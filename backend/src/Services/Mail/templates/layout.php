<!DOCTYPE html>
<html lang="cs">
<head>
    <meta charset="UTF-8">
    <title><?= $subject ?? 'Email' ?></title>
</head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:20px;">
    <tr>
        <td align="center">

            <table width="600" style="background:#ffffff;border-radius:8px;overflow:hidden;">
                
                <!-- HEADER -->
                <tr>
                    <td style="background:#1e3a8a;color:#fff;padding:20px;">
                        <h2 style="margin:0;">TERMONTA PRAHA a.s.</h2>
                    </td>
                </tr>

                <!-- CONTENT -->
                <tr>
                    <td style="padding:30px;">
                        <?= $content ?>
                    </td>
                </tr>

                <!-- FOOTER -->
                <tr>
                    <td>
                        <p style="font-style: italic; color: #474747; text-align:center; font-size: 11px;"><b>Na tento email neodpovídejte!!!</b> <br /> Slouží pouze k rozesílání odkazů a zvýšení zabezpečení aplikace.</p>
                    </td>
                </tr>
                <tr>
                    <td style="background:#f1f5f9;padding:20px;font-size:12px;color:#555;text-align:center;">
                        © <?php echo date('Y') ?> Termonta Praha a.s.<br>
                        Tento email byl generován automaticky.
                    </td>
                </tr>

            </table>

        </td>
    </tr>
</table>

</body>
</html>