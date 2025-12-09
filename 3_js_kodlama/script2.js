

// let sayilar=[3,5,7,8,12,23,45,66];
// for (let i=0;i<sayilar.length;i++){
//     console.log(`${sayilar[i]}'in karesi=` +sayilar[i]*sayilar[i]);
// }

// for (let i=0; i<sayilar.length;i++ ) {

//     if(sayilar[i]%5==0){
// console.log(sayilar[i]+" 5'in katıdır.");
//     }

// }
// for (let i=sayilar.length-1;i>=0;i--){
//     if (sayilar[i]<=100 && sayilar[i]>=10){
//         console.log(sayilar[i]);
//     }
    
// },
// let urunler=["iphone 16","samsung s25","iphone 17","samsung s26"];
// let count=0;
// for (let i=0;i<urunler.length;i++){
//     urunler[i]=urunler[i].toUpperCase();
//     if(urunler[i].includes("SAMSUNG")){
//         count++;
//     }
// }

// console.log(urunler);
// console.log(count);

// let ogrenciler=[
// {"ad" : "Yiğit", "soyad": "Bilgi", "notlar": [60,70,80]},
// {"ad": "Ada", "soyad": "Bilgi","notlar":[80,50,75]},
// {"ad":"Çınar","soyad": "Turan", "notlar":[70, 30,30] }
// ]       
// let sinif_ortalama=0;

// for (let i=0;i<ogrenciler.length;i++){
// let toplam=0;
// let basariNotu=0;
// let adet=0;

//     for(let j=0;j<ogrenciler[i].notlar.length;j++){
//        toplam=toplam+ogrenciler[i].notlar[j];
// adet++;
//     }
    
    
// basariNotu=Math.round(toplam/adet);
// sinif_ortalama+=basariNotu;
// if (basariNotu>=50){
//     console.log(`${ogrenciler[i].ad} ${ogrenciler[i].soyad}= not ortalaması= ${basariNotu} geçti`);
// }else{
// console.log(`${ogrenciler[i].ad} ${ogrenciler[i].soyad}= not ortalaması= ${basariNotu} kaldı`);

// }


// }
// console.log("sınıf ortalaması"+sinif_ortalama/ogrenciler.length);

// function selamlama(mesaj){
// console.log(mesaj);

// }
// selamlama("merhaba");
// selamlama("selam");

// function yasHesapla(dogumYili){
//     let simdi= new Date().getFullYear();

//     return simdi-dogumYili;
// }

// console.log(yasHesapla(1977));
// console.log(yasHesapla(1983));


// function emekliligeKacYilKaldi(dogumYili,isim) {

// let yas=yasHesapla(dogumYili);
// let kalan_sene=65-yas;

// if (kalan_sene>0){

//     console.log(`${isim} emekli olmanıza  ${kalan_sene} yıl kaldı. `);
// }
// else{
//     console.log("emekli oldunuz.");
// }

// }
// emekliligeKacYilKaldi(1977,"ali");

// function yaz(kelime,kez){
//     for(let i=1;i<=kez;i++){
//         console.log(kelime);
//     }
// }

// yaz("sebahattin",12);

// function hesaplaAlan(a,b){

//     return a*b;

// }
// function hesaplaCevre(a,b){

//     return 2*(a+b);

// }

// console.log("Diktörtgen Alan:"+hesaplaAlan(2,6));
// console.log("Diktörtgen Çevre:" + hesaplaCevre(2,6));

// function yaziTura(){
//     let sayi=Math.random();
//     if(sayi <=0.5){
//         return `yazı`;
//     }else {
//         return `tura`;
//     }

// }
// console.log(yaziTura());

// let dizi=new Array();

// function tamBolen(sayi){

//     for (let i=1;i<=sayi;i++){
//         if(sayi%i==0){
//         dizi.push(i);
//         }
//     }
//         return dizi;

// }
// console.log(tamBolen(15));

// function toplam(){
//     let sonuc=0;
//       for (let i=0;i<arguments.length;i++){

//         sonuc+=arguments[i];
//   }
//   return sonuc;

// }
// // let sonuc;

// console.log(toplam(10,20,1,45,23,1));

