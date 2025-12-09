 
//  console.log( "merhaba javascript");
//  console.log(5000);
// let 1urun=de;
// let var=123;
// let urunAdi="IPHONE 15"; //str 
// let urunFiyat='7000'; //str
// console.log(typeof urunAdi);
// console.log(typeof urunFiyat);
// let sinavNotu=40;
// let basariliMi=(sinavNotu>=50);
// console.log(basariliMi);
// let yas;
// console.log(yas);
// console.log(typeof yas);
// let ogr1Ad="ada bilgi";
// let o1dogumTarihi=2012;
// let o1not1=30,o1not2=40,o1not3=50;
// let ogr1Yas=2025-o1dogumTarihi;
// let o1notOrtalama=(o1not1+o1not2+o1not3)/3;
// let ogr1BasariDurumu=(o1notOrtalama>=50);

// console.log(ogr1BasariDurumu);
// console.log(o1notOrtalama);

// let ogr2Ad="yiğit bilgi";
// let o2dogumTarihi=2010;
// let o2not1=40, o2not2=40, o2not3=50;
// let ogr2Yas=2025-o2dogumTarihi;
// let o2notOrtalama=(o2not1+o2not2+o2not3)/3;
// let ogr2BasariDurumu=(o2notOrtalama>=50);
// console.log(ogr2BasariDurumu);
// console.log(parseInt(o2notOrtalama));




// var ad="Sebahattin";
// var soyad="köse";
// var yas=48;
// var sehir="trabzon";

// var mesaj='benim adım '+ ad+' ve soyadım '+soyad+ '. '+sehir + '\'da yaşıyorum.'+' emekliliğe '+ (65-yas) + ' yılım kaldı';
// console.log(mesaj);
// mesaj=`benim adım  ${ad} ve soyadım ${soyad}. ${sehir } da yaşıyorum. emekliliğe ${65-yas} yılım kaldı`;

// console.log(mesaj);

// var kursAdi="Komple Uygulamalı Web Geliştirme Eğitimi";
// var sonuc;
// sonuc=kursAdi.toLowerCase();
// sonuc=kursAdi.toUpperCase();
// sonuc=kursAdi.length;
// sonuc=kursAdi[0];
// sonuc=kursAdi.slice(-10);
// sonuc=kursAdi.substring(0,6);
// sonuc=kursAdi.replace("Eğitimi","Kursu");
// sonuc=kursAdi.indexOf("Komple");
// sonuc=kursAdi.split(" ");


// console.log(sonuc);

// let url="https://www.sadikturan.com";
// let kursAdi="Komple Web Geliştirme Kursu";
// let kurs;

// console.log("url karakter sayısı:"+url.length);

// let kelime=kursAdi.split(" ");
// console.log("kelime dizisi:"+kelime.length);

// let httpsMi=url.startsWith("https");
// console.log(httpsMi);

// if(kursAdi.includes("Web")){
// console.log("kelime var");}
// else
// console.log("kelime yok.");
// let yeniKursAdi=kursAdi.toLowerCase().replaceAll(" ","-").replace("ş","s");

// let yeniString=`${url}/${yeniKursAdi}`;
// console.log(yeniString);

// let sonuc;
// sonuc=10;
// sonuc="10";
// sonuc=Number(sonuc);
// sonuc=parseFloat("10.7");
// sonuc=parseFloat("a10a");
// sonuc=isNaN("a10");  //sayı mı?
// sonuc= Number.isInteger(10.3);
// let sayi=10.23551;
// sonuc=sayi.toPrecision(5);
// sonuc=sayi.toFixed(2);

// sonuc=Math.round(2.4);
// sonuc=Math.floor(1.6);
// sonuc=Math.sqrt(25);
// sonuc=Math.pow(2,5);
// sonuc=Math.min(25,0,1,-1);
// sonuc=Math.max(25,0,1,-1);

// sonuc=Math.floor(Math.random()*10+1);






// console.log(typeof sonuc);
// console.log(sonuc);


// let urunler=["iphone 15","iphone 16","iphone 17"];
// let fiyatlar= [50000,60000,7000];
// let renkler=["beyaz","siyah","gold"];



// let sonuc;

// let urun1=[
//     "iphone 15",
//     50000,
//     ["gold","beyaz","sarı"]
// ];


// let urun2=["iphone 16",60000,"siyah"];
// let urun3=["iphone 17",70000,"silver"];

// urun1[0]="iphone 15 pro";

// sonuc=`${urun1[0]} - ${urun1[1]} - ${urun1[2][0]}`;
// // sonuc=`${urunler[0]} - ${fiyatlar[0]} - ${renkler[0]}`;
// //  sonuc=`${urunler[1]} - ${fiyatlar[1]} - ${renkler[1]}`;

// //  sonuc=`${urunler[2]} - ${fiyatlar[2]} - ${renkler[2]}`;



// console.log(sonuc);

//dizi metotları

// let ogrenciler=["çınar","yiğit","Ada"];

// let sonuc;
// sonuc=ogrenciler.length;
// sonuc=ogrenciler.toString();
// sonuc=ogrenciler.join(" ");

// // sonuc=ogrenciler.pop();
// // sonuc=ogrenciler.shift();
// sonuc=ogrenciler.push("sena");
// sonuc=ogrenciler.unshift("sena");

// sonuc=ogrenciler.indexOf("yiğit");
// sonuc=ogrenciler.includes("yiğit");
// sonuc=ogrenciler.slice(0,2);



// console.log(sonuc);
// console.log(ogrenciler);

// let meyveler=["Kiraz","Karpuz","Kavun","Erik"];


// let sonuc;

// sonuc=meyveler.length;

// sonuc=meyveler.at(-1);  //son eleman

//  sonuc=meyveler.at(0);  //ilk eleman
// sonuc=meyveler.includes("Kavun");
// meyveler.push("Çilek");
// sonuc=meyveler.slice(-2);


// console.log(sonuc);
// console.log(meyveler);

// let ogr1=[
//     "Yiğit Bilgi",
//     2010,
//     [60,90,80]

// ];
// let ogr2=[
//     "Ada Bilgi",
//     2012,
//     [30,80,80]

// ];
// let ogr3=[
//     "Çınar Turan",
//     2017,
//     [60,90,80]

// ];

// console.log(`${ogr1[0]} yas:${2025-ogr1[1]}, not ortalaması: ${(ogr1[2][0]+ogr1[2][1]+ogr1[2][2])/3}`);
// console.log(`${ogr2[0]} yas:${2025-ogr2[1]}, not ortalaması: ${(ogr2[2][0]+ogr2[2][1]+ogr2[2][2])/3}`);
// console.log(`${ogr3[0]} yas:${2025-ogr3[1]}, not ortalaması: ${(ogr3[2][0]+ogr3[2][1]+ogr3[2][2])/3}`);


// let kullanici1={
//     "ad":"sadık",
//     "soyad":"turan",
//     "yas":40,
//     "adres":{"sehir":"kocaeli",
//         "ilce":"izmit"
//     },
//     "hobiler":["sinema","spor"]

// };

// let kullanici2={
//     "ad":"Çınar",
//     "soyad":"Turan",
//     "yas":7,
//     "adres":{"sehir":"kocaeli",
//         "ilce":"izmit"
//     },
//     "hobiler":["sinema","spor"]

// };
// let kullanicilar=[kullanici1,kullanici2];


// let sonuc;



// sonuc=kullanicilar[0].hobiler[1];
// console.log(sonuc);

let siparis1={
"siparisId":101,
"musteriId":12,
"siparisTarihi":"31.12.2025",
"odemeSekli":"krediKartı",
"kargoAdresi":"Yahya Kaptan Mah. Kocaeli İzmit",
"alinanUrunler":[
    {
    "urunId":"5",
    "urunBasligi":"iphone 16 pro",
    "urunUrl":"http://abc.com/iphone-16-pro",
    "urunFiyati":75000
    },

    {
    "urunId":6,
    "urunBasligi":"iphone 16 pro max",
    "urunUrl":"http://abc.com/iphone-16-pro-max",
    "urunFiyati":85000
    }]

};

let siparis2={

"siparisId":102,
"musteriId":12,
"siparisTarihi":"30.11.2025",

"odemeSekli":"krediKartı",
"kargoAdresi":"Yahya Kaptan Mah. Kocaeli İzmit",
"alinanUrunler":{
    "urunId":6,
    "urunBasligi":"iphone 16 pro max",
    "urunUrl":"http://abc.com/iphone-16-pro-max",
    "urunFiyati":85000
}

};


let sip1ToplamUcret=siparis1.alinanUrunler[0].urunFiyati*1.20+siparis1.alinanUrunler[1].urunFiyati*1.20;
let sip2ToplamUcret=siparis2.alinanUrunler.urunFiyati*1.20;
console.log("sipariş 1 toplam ücret:"+sip1ToplamUcret);
console.log("sipariş 2 toplam ücret:"+sip2ToplamUcret);


let toplamUcret=sip1ToplamUcret+sip2ToplamUcret;
console.log(toplamUcret);



