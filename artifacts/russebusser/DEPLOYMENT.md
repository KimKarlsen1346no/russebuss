# Deployment – Russebusser.no

## Building locally

Make sure you have Node.js (v18+) and pnpm installed.

From the workspace root, run:

```bash
pnpm --filter @workspace/russebusser run build
```

The finished static site lands in:

```
artifacts/russebusser/dist/public/
```

## What to upload to one.com

Upload **all contents** of `artifacts/russebusser/dist/public/` to the webroot of your one.com hosting account (typically the `www/` or `public_html/` folder).

The `send.php` file is automatically included in the build output — no extra steps needed.

## Adding the SMTP password

After uploading, open `send.php` on the server and set the real password:

```php
define('SMTP_PASSWORD', 'DIN_SMTP_PASSORD_HER');
```

Replace `DIN_SMTP_PASSORD_HER` with the actual password for `post@russebusser.no`.

SMTP settings in `send.php`:

| Setting  | Value              |
|----------|--------------------|
| Host     | send.one.com       |
| Port     | 587                |
| Security | STARTTLS           |
| Username | post@russebusser.no |
| Password | *(set manually)*   |

## PHPMailer (recommended)

`send.php` tries to load PHPMailer automatically. If it is not present it falls back to PHP's built-in `mail()` function.

To get PHPMailer working on one.com, upload the [PHPMailer source files](https://github.com/PHPMailer/PHPMailer) into a subfolder called `PHPMailer/` next to `send.php`, keeping the `src/` directory structure intact:

```
www/
├── index.html
├── send.php
└── PHPMailer/
    └── src/
        ├── PHPMailer.php
        ├── SMTP.php
        └── Exception.php
```
