<#
.SYNOPSIS
Bu script, Windows Yazdırma Hizmeti loglarını izler ve bir yazdırma işi (Event ID 307)
tamamlandığında detayları bir web uygulamasına gönderir.
#>

# ADIM 2'DE KOPYALADIĞINIZ WEB UYGULAMASI URL'SİNİ BURAYA YAPIŞTIRIN
$webAppUrl = "https://script.google.com/macros/s/AKfycbyDbXnchHXU9u9H7lwU71TP_TM8I4CosNcQqIvnDst4_sWKBs4TZ5v7j7js8yxWDvXhfA/exec"

# XML formatında olay sorgusu. Sadece yazdırma işinin başarıyla tamamlandığı olayları filtreler.
$query = @"
<QueryList>
  <Query Id="0" Path="Microsoft-Windows-PrintService/Operational">
    <Select Path="Microsoft-Windows-PrintService/Operational">*[System[(EventID=307)]]</Select>
  </Query>
</QueryList>
"@

# Sonsuz bir döngüde yeni yazdırma olaylarını bekle.
while ($true) {
    # Olay logunu sorgula ve en yeni olayı al. Wait-Event ile yeni bir olay gelene kadar bekle.
    $event = Get-WinEvent -FilterXml $query -MaxEvents 1 | Wait-Event -Timeout 10
    if ($null -ne $event) {
        try {
            # Olayın XML içeriğini al ve işle.
            $eventXml = [xml]$event.Message
            $jobInfo = $eventXml.Event.UserData.RenderedDocument

            # Gerekli bilgileri değişkenlere ata.
            $bilgisayar = $env:COMPUTERNAME
            $kullanici = $jobInfo.Param1
            $belge = $jobInfo.Param2
            $yazici = $jobInfo.Param3
            $sayfa = $jobInfo.Param6
            $kopya = $jobInfo.Param5

            # Ekrana yazdırma (Test amaçlı, isteğe bağlı)
            Write-Host "Yazdırma işi algılandı:"
            Write-Host "Kullanıcı: $kullanici, Bilgisayar: $bilgisayar, Belge: $belge, Yazıcı: $yazici, Sayfa: $sayfa"

            # Gönderilecek veriyi JSON formatına hazırla.
            $payload = @{
                kullanici = $kullanici
                bilgisayar = $bilgisayar
                belge = $belge
                yazici = $yazici
                sayfa = $sayfa
                kopya = $kopya
            } | ConvertTo-Json

            # Apps Script'e HTTP POST isteği gönder.
            Invoke-RestMethod -Uri $webAppUrl -Method Post -Body $payload -ContentType 'application/json'

            Write-Host "Veri başarıyla gönderildi."
        }
        catch {
            # Hata olursa ekrana yazdır.
            Write-Host "Bir hata oluştu: $($_.Exception.Message)"
        }
    }
    # Döngüyü tekrar başlatmadan önce kısa bir bekleme süresi
    Start-Sleep -Seconds 5
}