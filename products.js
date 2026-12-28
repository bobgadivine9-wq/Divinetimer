/* Your products. To add one, copy a block, change the words, and upload the folder again.
   status: "available" shows a Buy button (needs buyUrl). status: "soon" shows Coming soon and the email sign-up.
   page: set only if the product has its own full page (the planner does). Otherwise the site builds the page from these words.
   price: optional, for example "$12". Leave "" to hide it. */
window.PRODUCTS=[
  {id:"planner-2027",kind:"PDF planner",title:"2027 Daily Meditation Planner",
   tagline:"A page a day, between the days of creation and the Moon.",
   image:"assets/planner/cover.jpg",status:"available",price:"",
   buyUrl:(window.SITE&&window.SITE.payUrl)||"",page:"planner.html",
   description:["A page for every day of 2027, with the day of creation and its picture, the Moon time, the Hebrew word, the scriptures, a short meditation and room to write."],
   includes:[]},
  {id:"prospering-by-the-stars",kind:"PDF guide",title:"Prospering by the Stars",
   tagline:"A new PDF from Njiforti Divine Bobga is on its way.",
   image:"assets/products/prospering-by-the-stars.jpg",status:"soon",price:"",buyUrl:"",page:"",
   description:["This guide is being prepared. Join the list below and you will be the first to know when it is ready."],
   includes:[]}
];
