<?php
/**
 * Russebusser.no – Skjemahåndtering
 *
 * Krav: Last opp PHPMailer til samme mappe som denne filen, eller installer via Composer.
 *   Alternativ A (Composer): kjør `composer require phpmailer/phpmailer` i rotkatalogen,
 *                            og sørg for at vendor/autoload.php finnes.
 *   Alternativ B (manuell):  Last ned PHPMailer fra https://github.com/PHPMailer/PHPMailer
 *                            og legg mappene src/ og Exception.php i en undermappe kalt PHPMailer/.
 *
 * ============================================================
 * SMTP-innstillinger – fyll inn korrekte verdier her
 * ============================================================
 */
define('SMTP_HOST',     'send.one.com');
define('SMTP_PORT',     587);
define('SMTP_USERNAME', 'post@russebusser.no'); // Oppdater om brukernavn er annerledes
define('SMTP_PASSWORD', 'DIN_SMTP_PASSORD_HER'); // Sett inn ditt faktiske passord etter opplasting
define('MAIL_FROM',     'post@russebusser.no');
define('MAIL_TO',       'post@russebusser.no');
define('MAIL_SUBJECT',  'Ny forespørsel fra Russebusser.no');
// ============================================================

header('Content-Type: application/json; charset=utf-8');

// Tillat kun POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode ikke tillatt']);
    exit;
}

// ── Hjelper: hent og rens felt ────────────────────────────────
function field(string $key, string $default = ''): string {
    return isset($_POST[$key]) ? trim(strip_tags($_POST[$key])) : $default;
}

// ── Valider påkrevde felt ─────────────────────────────────────
$errors = [];

$typeHenvendelse = field('typeHenvendelse');
$navn            = field('navn');
$epost           = field('epost');
$telefon         = field('telefon');
$hentedato       = field('hentedato');
$hentetid        = field('hentetid');
$henteadresse    = field('henteadresse');
$postnummer      = field('postnummer');
$sted            = field('sted');
$sjafor          = field('sjafor');
$antispam        = field('antispam');

$returdato       = field('returdato');
$returtid        = field('returtid');
$returadresse    = field('returadresse');
$returPostnummer = field('returPostnummer');
$returSted       = field('returSted');
$antallPersoner  = field('antallPersoner');
$formaal         = field('formaal');
$kommentar       = field('kommentar');

if (!in_array($typeHenvendelse, ['Forespørsel', 'Booking'], true)) $errors[] = 'Type henvendelse er ugyldig';
if (strlen($navn) < 2)         $errors[] = 'Navn mangler';
if (!filter_var($epost, FILTER_VALIDATE_EMAIL)) $errors[] = 'Ugyldig e-postadresse';
if (strlen($telefon) < 8)      $errors[] = 'Telefonnummer mangler';
if (empty($hentedato))         $errors[] = 'Hentedato mangler';
if (empty($hentetid))          $errors[] = 'Klokkeslett for henting mangler';
if (empty($henteadresse))      $errors[] = 'Henteadresse mangler';
if (strlen($postnummer) < 4)   $errors[] = 'Postnummer mangler';
if (empty($sted))              $errors[] = 'Sted mangler';
if (!in_array($sjafor, ['Ja', 'Nei', 'Usikker'], true)) $errors[] = 'Sjåfør-valg mangler';

// Anti-spam
if ($antispam !== '10') {
    $errors[] = 'Feil svar på sikkerhetsspørsmål';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit;
}

// ── Bygg e-postinnhold ────────────────────────────────────────
function row(string $label, string $value): string {
    if ($value === '') return '';
    return sprintf("%-30s %s\n", $label . ':', $value);
}

$body  = "RUSSEBUSSER.NO – NY FORESPØRSEL\n";
$body .= str_repeat('=', 50) . "\n\n";
$body .= row('Type henvendelse', $typeHenvendelse);
$body .= "\n--- KONTAKTINFORMASJON ---\n";
$body .= row('Navn',             $navn);
$body .= row('E-post',           $epost);
$body .= row('Telefon',          $telefon);
$body .= "\n--- HENTING ---\n";
$body .= row('Hentedato',        $hentedato);
$body .= row('Klokkeslett',      $hentetid);
$body .= row('Henteadresse',     $henteadresse);
$body .= row('Postnummer',       $postnummer);
$body .= row('By/sted',          $sted);
if ($returdato || $returtid || $returadresse) {
    $body .= "\n--- RETUR ---\n";
    $body .= row('Returdato',        $returdato);
    $body .= row('Returtid',         $returtid);
    $body .= row('Leveringsadresse', $returadresse);
    $body .= row('Postnummer retur', $returPostnummer);
    $body .= row('By/sted retur',    $returSted);
}
$body .= "\n--- DETALJER ---\n";
$body .= row('Antall personer',  $antallPersoner ?: '–');
$body .= row('Hva gjelder',      $formaal ?: '–');
$body .= row('Ønsker sjåfør',    $sjafor);
if ($kommentar) {
    $body .= "\n--- KOMMENTARER ---\n" . $kommentar . "\n";
}
$body .= "\n" . str_repeat('=', 50) . "\n";
$body .= "Sendt fra russebusser.no\n";

// ── Last inn PHPMailer ────────────────────────────────────────
// Prøver Composer-autoloader først, deretter manuell inkludering
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require __DIR__ . '/vendor/autoload.php';
} elseif (file_exists(__DIR__ . '/PHPMailer/src/PHPMailer.php')) {
    require __DIR__ . '/PHPMailer/src/Exception.php';
    require __DIR__ . '/PHPMailer/src/PHPMailer.php';
    require __DIR__ . '/PHPMailer/src/SMTP.php';
} else {
    // Fallback: bruk PHP mail() dersom PHPMailer ikke er installert
    $headers  = "From: " . MAIL_FROM . "\r\n";
    $headers .= "Reply-To: " . $epost . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = mail(MAIL_TO, MAIL_SUBJECT, $body, $headers);
    if ($sent) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Kunne ikke sende e-post. Kontakt oss direkte.']);
    }
    exit;
}

// ── Send via PHPMailer / SMTP ─────────────────────────────────
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = SMTP_PORT;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom(MAIL_FROM, 'Russebusser.no');
    $mail->addAddress(MAIL_TO, 'Russebusser.no');
    $mail->addReplyTo($epost, $navn);

    $mail->Subject = MAIL_SUBJECT . ' – ' . $typeHenvendelse . ' fra ' . $navn;
    $mail->Body    = $body;

    $mail->send();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Kunne ikke sende e-post. Kontakt oss direkte på post@russebusser.no'
    ]);
}
