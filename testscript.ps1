# --- HATA AYIKLAMA SCRIPT'İ ---
# Bu script sadece araştırma amaçlıdır. Veri göndermez.
# Amacı, sisteminizdeki gerçek bir yazdırma olayının içeriğini göstermektir.

Write-Host "HATA AYIKLAMA MODU: Yazdırma olayları dinleniyor..." -ForegroundColor Magenta
Write-Host "Lütfen ŞİMDİ bir test çıktısı (1 sayfa) alın. Olayın detayları aşağıda görünecektir."

# Sadece son bir dakika içindeki olayları kontrol etmeye başla.
$baslangicZamani = (Get-Date).AddMinutes(-1)

# Olay bulana kadar 1 dakika bekle.
$zamanAsimi = New-TimeSpan -Minutes 1
$zamanlayici = [System.Diagnostics.Stopwatch]::StartNew()

while ($zamanlayici.Elapsed -lt $zamanAsimi) {
    try {
        $yeniOlay = Get-WinEvent -FilterHashtable @{
            LogName   = 'Microsoft-Windows-PrintService/Operational'
            ID        = 307
            StartTime = $baslangicZamani
        } -MaxEvents 1 -ErrorAction SilentlyContinue

        if ($null -ne $yeniOlay) {
            Write-Host "`n---------------------------------------------------" -ForegroundColor Green
            Write-Host "BAŞARILI: Yeni bir yazdırma olayı (ID 307) algılandı!" -ForegroundColor Green
            Write-Host "Olay Zamanı: $($yeniOlay.TimeCreated)"
            Write-Host "---------------------------------------------------"

            # Olayın XML verisini işle
            $eventXml = [xml]$yeniOlay.ToXml()
            $jobInfo = $eventXml.Event.UserData.RenderedDocument

            if ($null -ne $jobInfo) {
                Write-Host "Bulunan Olay Parametreleri:"
                # Bulunan tüm parametreleri (Param1, Param2, ...) ve içerdikleri değerleri yazdır.
                for ($i = 1; $i -le 8; $i++) {
                    $paramAdi = "Param" + $i
                    $paramDegeri = $jobInfo.$paramAdi
                    Write-Host "  - $($paramAdi): `"$($paramDegeri)`""
                }
            }
            else {
                Write-Host "UYARI: Olay algılandı fakat 'RenderedDocument' (jobInfo) bölümü boştu." -ForegroundColor Yellow
            }

            Write-Host "`n---------------------------------------------------"
            Write-Host "Hata ayıklama tamamlandı. Bu pencereyi kapatabilirsiniz."
            Write-Host "Lütfen yeşil satırlardan itibaren başlayan ÇIKTIYI kopyalayıp paylaşın."
            # İlk olayı bulduktan sonra döngüden çık
            break
        }
    }
    catch {
        Write-Host "Bir hata oluştu: $($_.Exception.Message)" -ForegroundColor Red
    }

    # Tekrar kontrol etmeden önce 2 saniye bekle
    Start-Sleep -Seconds 2
    Write-Host "." -NoNewline
}

if ($null -eq $yeniOlay) {
    Write-Host "`nZaman aşımı: 1 dakika içinde yeni bir yazdırma olayı bulunamadı." -ForegroundColor Red
}