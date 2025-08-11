<!-- Nasıl oluşturacaksınız?

Alıntı oluşturucumuzun, harici bir API'den (https://zenquotes.io/api/random) alıntıları almak üzere bir "yan etki" gerçekleştirmek için useEffect hook kullanması gerekecektir.

Alıntılarımızı aldıktan sonra, onları arayacağımız quotes yerel state’ine koyacağız.

Daha sonra bu alıntı dizisini alacağız ve bu array içinde element seçmek için fonksiyon kullanacağız.

Ardından quote adlı başka bir state değişkenine koyacağız, bu da daha sonra kullanıcımıza görüntülenebilecek.

Ayrıca aynı işlemi gerçekleştirecek her alıntı üzerine "New Quote" butonunu eklemek istiyoruz - dizimizden yeni rastgele alıntı alın ve yerleştirin.

Son olarak, alıntılar state ile yüklenmez. Bu nedenle uygulamamızın hata atmadığından emin olmak için bu alıntılardan bir değer almaya çalışmadan önce nesnemizi güvenli bir şekilde kontrol etmek için isteğe bağlı zincirleme operatörünü/ Conditional chaining operator (?) kullandığımızdan emin olacağız.

Çalışacağınız React konseptleri:


• useEffect (yan etkiler gerçekleştirmek için)
• Fetch API'si ile HTTP istekleri
• Conditional chaining operator (?) -->
