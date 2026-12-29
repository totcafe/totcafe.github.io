// Prices in EGP. null means to ask the café. An item’s stable id also names its photo.
const MENU = [
  {"id":"coffee","ar":"القهوة","en":"Coffee","icon":"coffee","items":[
    {"id":1,"ar":"قهوة تركي","en":"Turkish Coffee","price":65},
    {"id":2,"ar":"قهوة تركي دبل","en":"Double Turkish Coffee","price":75},
    {"id":3,"ar":"قهوة فرنساوي","en":"French Coffee","price":80},
    {"id":4,"ar":"قهوة بالبندق","en":"Hazelnut Coffee","price":85},
    {"id":5,"ar":"قهوة بالنوتيلا","en":"Nutella Coffee","price":75},
    {"id":6,"ar":"إسبريسو سنجل","en":"Single Espresso","price":70},
    {"id":7,"ar":"إسبريسو دبل","en":"Double Espresso","price":80},
    {"id":8,"ar":"قهوة أمريكية","en":"American Coffee","price":85},
    {"id":9,"ar":"كابتشينو","en":"Cappuccino","price":110},
    {"id":10,"ar":"لاتيه","en":"Latte","price":110},
    {"id":11,"ar":"ماكياتو سنجل","en":"Single Macchiato","price":85},
    {"id":12,"ar":"ماكياتو دبل","en":"Double Macchiato","price":95},
    {"id":13,"ar":"كورتادو","en":"Cortado","price":95},
    {"id":14,"ar":"كراميل ماكياتو","en":"Caramel Macchiato","price":120},
    {"id":15,"ar":"موكا","en":"Mocha","price":120},
    {"id":16,"ar":"نسكافيه","en":"Nescafé","price":65},
    {"id":17,"ar":"نسكافيه بالحليب","en":"Nescafé with Milk","price":105},
    {"id":18,"ar":"هوت شوكليت","en":"Hot Chocolate","price":110},
    {"id":19,"ar":"هوت شوكليت مارشميلو","en":"Marshmallow Hot Chocolate","price":130},
    {"id":20,"ar":"فلات وايت","en":"Flat White","price":110},
    {"id":21,"ar":"سبانش لاتيه","en":"Spanish Latte","price":120}
  ]},
  {"id":"iced-coffee","ar":"قهوة مثلجة","en":"Iced Coffee","icon":"iced","items":[
    {"id":73,"ar":"آيس موكا","en":"Iced Mocha","price":130},
    {"id":74,"ar":"آيس لاتيه","en":"Iced Latte","price":120},
    {"id":75,"ar":"آيس شوكليت","en":"Iced Chocolate","price":130},
    {"id":76,"ar":"آيس كابتشينو","en":"Iced Cappuccino","price":120},
    {"id":77,"ar":"آيس تي","en":"Iced Tea","price":100},
    {"id":78,"ar":"قهوة إسبانية مثلجة","en":"Iced Spanish Coffee","price":130},
    {"id":79,"ar":"آيس كراميل لاتيه","en":"Iced Caramel Latte","price":130}
  ]},
  {"id":"hot-drinks","ar":"مشروبات ساخنة","en":"Hot Drinks","icon":"hot","items":[
    {"id":22,"ar":"شاي","en":"Hot Tea","price":50},
    {"id":23,"ar":"شاي أخضر","en":"Green Tea","price":60},
    {"id":24,"ar":"شاي بالحليب","en":"Tea with Milk","price":80},
    {"id":25,"ar":"شاي بالنكهات","en":"Flavoured Tea","price":65},
    {"id":26,"ar":"برّاد شاي","en":"Pot of Tea","price":90},
    {"id":27,"ar":"يانسون","en":"Anise","price":50},
    {"id":28,"ar":"نعناع","en":"Mint","price":50},
    {"id":29,"ar":"زنجبيل","en":"Ginger","price":70},
    {"id":30,"ar":"كركديه","en":"Hibiscus","price":50},
    {"id":31,"ar":"قرفة","en":"Cinnamon","price":70},
    {"id":32,"ar":"قرفة بالحليب","en":"Cinnamon with Milk","price":85},
    {"id":33,"ar":"هوت سيدر","en":"Hot Cider","price":85},
    {"id":34,"ar":"كوكتيل أعشاب","en":"Herbal Blend","price":80},
    {"id":35,"ar":"سحلب بالمكسرات","en":"Sahlab with Nuts","price":100},
    {"id":36,"ar":"سحلب بالفواكه","en":"Fruit Sahlab","price":140},
    {"id":37,"ar":"سحلب أوريو","en":"Oreo Sahlab","price":130}
  ]},
  {"id":"matcha","ar":"ماتشا","en":"Matcha","icon":"leaf","items":[
    {"id":83,"ar":"آيس ماتشا لاتيه","en":"Iced Matcha Latte","price":130},
    {"id":84,"ar":"ماتشا بجوز الهند","en":"Coconut Matcha","price":130},
    {"id":85,"ar":"آيس ماتشا","en":"Iced Matcha","price":110},
    {"id":86,"ar":"سبانش ماتشا","en":"Spanish Matcha","price":110}
  ]},
  {"id":"fresh-drinks","ar":"عصائر فريش","en":"Fresh Juices","icon":"citrus","items":[
    {"id":38,"ar":"عصير مانجو","en":"Mango Juice","price":110},
    {"id":39,"ar":"مانجو وخوخ","en":"Mango & Peach","price":130},
    {"id":40,"ar":"مانجو وكيوي","en":"Mango & Kiwi","price":130},
    {"id":41,"ar":"عصير فراولة","en":"Strawberry Juice","price":110},
    {"id":42,"ar":"عصير جوافة","en":"Guava Juice","price":110},
    {"id":43,"ar":"عصير برتقال","en":"Orange Juice","price":105},
    {"id":44,"ar":"عصير ليمون","en":"Lemon Juice","price":95},
    {"id":45,"ar":"ليمون بالنعناع","en":"Mint Lemonade","price":100},
    {"id":46,"ar":"عصير بطيخ","en":"Watermelon Juice","price":120},
    {"id":47,"ar":"موز بالحليب","en":"Banana with Milk","price":130},
    {"id":48,"ar":"جوافة بالحليب","en":"Guava with Milk","price":130},
    {"id":49,"ar":"غرين بوينت","en":"Green Point","price":120},
    {"id":50,"ar":"عصير كيوي","en":"Kiwi Juice","price":140},
    {"id":51,"ar":"عصير أفوكادو","en":"Avocado Juice","price":160}
  ]},
  {"id":"dessert","ar":"حلويات","en":"Desserts","icon":"cake","items":[
    {"id":121,"ar":"مولتن كيك","en":"Molten Chocolate Cake","price":100},
    {"id":122,"ar":"مولتن كيك عيد ميلاد","en":"Birthday Molten Cake","price":150},
    {"id":123,"ar":"شوكولاتة كيك","en":"Chocolate Cake","price":125},
    {"id":124,"ar":"كيكة شوكولاتة لعيد الميلاد","en":"Chocolate Birthday Cake","price":150},
    {"id":125,"ar":"تشيز كيك كلاسيك","en":"Classic Cheesecake","price":120},
    {"id":126,"ar":"تشيز كيك لعيد الميلاد","en":"Birthday Cheesecake","price":150},
    {"id":127,"ar":"براونيز","en":"Brownies","price":85},
    {"id":128,"ar":"ريد فيلفت كيك","en":"Red Velvet Cake","price":125},
    {"id":129,"ar":"تشيز كيك بلو بيري","en":"Blueberry Cheesecake","price":130},
    {"id":130,"ar":"تيراميسو","en":"Tiramisu","price":130},
    {"id":131,"ar":"إنجلش كيك","en":"English Cake","price":80}
  ]},
  {"id":"bakery","ar":"مخبوزات","en":"Bakery","icon":"bakery","items":[
    {"id":132,"ar":"كوكيز شوكولاتة","en":"Chocolate Cookies","price":80},
    {"id":133,"ar":"مافن بلو بيري","en":"Blueberry Muffin","price":80},
    {"id":134,"ar":"مافن شوكولاتة","en":"Chocolate Muffin","price":80}
  ]},
  {"id":"sandwiches","ar":"ساندوتشات","en":"Sandwiches","icon":"sandwich","items":[
    {"id":139,"ar":"تركي مدخن وإيمنتال","en":"Smoked Turkey & Emmental","price":145},
    {"id":140,"ar":"باجيت بني بالتونة","en":"Tuna on Brown Baguette","price":150},
    {"id":141,"ar":"بافلو تشيكن","en":"Buffalo Chicken","price":155},
    {"id":142,"ar":"تشيكن تندوري","en":"Tandoori Chicken","price":155},
    {"id":143,"ar":"تشيكن رانش","en":"Ranch Chicken","price":155},
    {"id":144,"ar":"تشيكن سريراتشا","en":"Sriracha Chicken","price":155},
    {"id":145,"ar":"ساندوتش تريبل تشيز","en":"Triple Cheese Sandwich","price":140},
    {"id":146,"ar":"كلوب ساندوتش","en":"Club Sandwich","price":155},
    {"id":147,"ar":"هوم تاون باربيكيو","en":"Hometown BBQ","price":155}
  ]},
  {"id":"meals","ar":"وجبات","en":"Meals","icon":"meal","items":[
    {"id":148,"ar":"شيش طاووق مشوي","en":"Grilled Shish Tawook","price":180},
    {"id":149,"ar":"دجاج مشوي بالهاني ماسترد","en":"Honey Mustard Grilled Chicken","price":180},
    {"id":150,"ar":"دجاج مشوي مكسيكي","en":"Mexican Grilled Chicken","price":180},
    {"id":151,"ar":"دجاج مشوي بصوص ديمي جلاس","en":"Demi-Glace Grilled Chicken","price":180}
  ]},
  {"id":"birthday","ar":"أعياد ميلاد","en":"Birthdays","icon":"gift","items":[
    {"id":152,"ar":"عيد ميلاد حتى 5 أشخاص","en":"Birthday for up to 5 guests","price":250},
    {"id":153,"ar":"عيد ميلاد من 5 إلى 10 أشخاص","en":"Birthday for 5–10 guests","price":500},
    {"id":154,"ar":"عيد ميلاد لأكثر من 10 أشخاص","en":"Birthday for over 10 guests","price":1000}
  ]},
  {"id":"croissants","ar":"كرواسون","en":"Croissants","icon":"croissant","items":[
    {"id":135,"ar":"كرواسون تشيكن سيزر","en":"Chicken Caesar Croissant","price":155,"detailAr":"كرواسون بالزبدة مع دجاج مشوي، خس، بارميزان وصوص سيزر.","detailEn":"Butter croissant with grilled chicken, lettuce, parmesan & Caesar dressing."},
    {"id":136,"ar":"كرواسون سموكد تركي","en":"Smoked Turkey Croissant","price":145,"detailAr":"كرواسون بالزبدة مع تركي مدخن، جبنة شيدر وخس طازج.","detailEn":"Butter croissant with smoked turkey, cheddar cheese & fresh lettuce."},
    {"id":137,"ar":"كرواسون روست بيف","en":"Roast Beef Croissant","price":150,"detailAr":"كرواسون بالزبدة مع روست بيف، شيدر، خس وصوص هاني ماسترد.","detailEn":"Butter croissant with roast beef, cheddar cheese, lettuce & honey mustard."},
    {"id":138,"ar":"كرواسون تونة","en":"Tuna Croissant","price":150,"detailAr":"كرواسون بالزبدة مع تونة، خس ومخلل.","detailEn":"Butter croissant with tuna mix, lettuce & pickles."}
  ]},
  {"id":"frappe","ar":"فرابيه","en":"Frappé","icon":"frappe","items":[
    {"id":80,"ar":"فرابيه شوكولاتة","en":"Chocolate Frappé","price":130},
    {"id":81,"ar":"فرابيه كراميل","en":"Caramel Frappé","price":130},
    {"id":82,"ar":"فرابيه فانيليا","en":"Vanilla Frappé","price":120}
  ]},
  {"id":"milkshake","ar":"ميلك شيك","en":"Milkshakes","icon":"shake","items":[
    {"id":87,"ar":"ميلك شيك مانجو","en":"Mango Milkshake","price":130},
    {"id":88,"ar":"ميلك شيك توت","en":"Berries Milkshake","price":130},
    {"id":89,"ar":"ميلك شيك توت مشكّل","en":"Mixed Berry Milkshake","price":140},
    {"id":90,"ar":"ميلك شيك كراميل","en":"Caramel Milkshake","price":130},
    {"id":91,"ar":"ميلك شيك فراولة","en":"Strawberry Milkshake","price":130},
    {"id":92,"ar":"ميلك شيك شوكولاتة","en":"Chocolate Milkshake","price":130},
    {"id":93,"ar":"ميلك شيك أوريو","en":"Oreo Milkshake","price":140},
    {"id":94,"ar":"ميلك شيك فانيليا","en":"Vanilla Milkshake","price":120},
    {"id":95,"ar":"ميلك شيك لوتس","en":"Lotus Milkshake","price":130}
  ]},
  {"id":"smoothie","ar":"سموذي","en":"Smoothies","icon":"smoothie","items":[
    {"id":96,"ar":"سموذي مانجو","en":"Mango Smoothie","price":120},
    {"id":97,"ar":"سموذي بطيخ","en":"Watermelon Smoothie","price":120},
    {"id":98,"ar":"سموذي كيوي","en":"Kiwi Smoothie","price":150},
    {"id":99,"ar":"سموذي توت","en":"Berries Smoothie","price":120},
    {"id":100,"ar":"سموذي خوخ","en":"Peach Smoothie","price":120},
    {"id":101,"ar":"سموذي أناناس","en":"Pineapple Smoothie","price":120},
    {"id":102,"ar":"سموذي بطيخ ونعناع","en":"Watermelon Mint Smoothie","price":130}
  ]},
  {"id":"yogurt-drinks","ar":"زبادي","en":"Yogurt Drinks","icon":"yogurt","items":[
    {"id":103,"ar":"زبادي بالعسل","en":"Honey Yogurt","price":100},
    {"id":104,"ar":"زبادي بالمانجو","en":"Mango Yogurt","price":130},
    {"id":105,"ar":"زبادي بالفراولة","en":"Strawberry Yogurt","price":120},
    {"id":106,"ar":"زبادي بالموز","en":"Banana Yogurt","price":120},
    {"id":107,"ar":"زبادي بالتوت","en":"Berries Yogurt","price":110},
    {"id":108,"ar":"زبادي بالفانيليا","en":"Vanilla Yogurt","price":110},
    {"id":109,"ar":"زبادي بالكيوي","en":"Kiwi Yogurt","price":140},
    {"id":110,"ar":"زبادي بالفواكه","en":"Fruit Yogurt","price":160},
    {"id":111,"ar":"زبادي بالباشن فروت","en":"Passion Fruit Yogurt","price":120}
  ]},
  {"id":"booba","ar":"بوبا","en":"Boba","icon":"boba","items":[
    {"id":112,"ar":"بوبا كلاسيك","en":"Classic Boba","price":null},
    {"id":113,"ar":"بوبا فراولة","en":"Strawberry Boba","price":null},
    {"id":114,"ar":"بوبا بلو بيري","en":"Blueberry Boba","price":null},
    {"id":115,"ar":"بوبا مانجو","en":"Mango Boba","price":null},
    {"id":116,"ar":"بوبا ليتشي","en":"Lychee Boba","price":null}
  ]},
  {"id":"ice-cream","ar":"آيس كريم","en":"Ice Cream","icon":"icecream","items":[
    {"id":117,"ar":"آيس كريم شوكولاتة","en":"Chocolate Ice Cream","price":65,"detailAr":"بولتين","detailEn":"Two scoops"},
    {"id":118,"ar":"آيس كريم فانيليا","en":"Vanilla Ice Cream","price":65,"detailAr":"بولتين","detailEn":"Two scoops"},
    {"id":119,"ar":"آيس كريم مانجو","en":"Mango Ice Cream","price":65,"detailAr":"بولتين","detailEn":"Two scoops"},
    {"id":120,"ar":"آيس كريم فراولة","en":"Strawberry Ice Cream","price":65,"detailAr":"بولتين","detailEn":"Two scoops"}
  ]},
  {"id":"soda-cocktail","ar":"كوكتيلات صودا","en":"Soda Cocktails","icon":"cocktail","items":[
    {"id":65,"ar":"موخيتو","en":"Mojito","price":110},
    {"id":66,"ar":"سكوتش مينت","en":"Scotch Mint","price":110},
    {"id":67,"ar":"صَن شاين","en":"Sunshine","price":110},
    {"id":68,"ar":"بلو سكاي","en":"Blue Sky","price":110},
    {"id":69,"ar":"تشيري كولا","en":"Cherry Cola","price":110},
    {"id":70,"ar":"إلكتريك ليمون","en":"Electric Lemon","price":110},
    {"id":71,"ar":"سوبرمان","en":"Superman","price":140},
    {"id":72,"ar":"ريد بول باشن فروت","en":"Passion Fruit Red Bull","price":130}
  ]},
  {"id":"soft-drinks","ar":"مشروبات غازية","en":"Soft Drinks","icon":"soda","items":[
    {"id":52,"ar":"مياه","en":"Water","price":25},
    {"id":53,"ar":"سفن أب","en":"7UP","price":65},
    {"id":54,"ar":"كوكاكولا","en":"Coca-Cola","price":65},
    {"id":55,"ar":"بيبسي","en":"Pepsi","price":65},
    {"id":56,"ar":"بيبسي دايت","en":"Pepsi Diet","price":65},
    {"id":57,"ar":"في سفن","en":"V Seven","price":65},
    {"id":58,"ar":"في كولا","en":"V Cola","price":65},
    {"id":59,"ar":"تويست","en":"Twist","price":65},
    {"id":60,"ar":"فيوري","en":"Fury","price":70},
    {"id":61,"ar":"شويبس","en":"Schweppes","price":65},
    {"id":62,"ar":"فيروز","en":"Fayrouz","price":65},
    {"id":63,"ar":"بيريل","en":"Birell","price":65},
    {"id":64,"ar":"ريد بول","en":"Red Bull","price":100}
  ]}
];
