/* The Still Water — the quiet host.
   No tracking, no cookies, no requests out. The nightly board turns by the
   visitor's own calendar. */

(function () {
  "use strict";

  /* Sunday-first, matching Date#getDay(). */
  var nights = [
    {
      tea: "Sunday Tea (the good pot)",
      bake: "Brown Bread & Butter",
      brew: "Home Brew",
      verse: "\u201cCome unto me, all ye that labour and are heavy laden, and I will give you rest.\u201d",
      ref: "Matthew 11:28",
      question: "Is there anything you would like to put down here for a while?"
    },
    {
      tea: "Honeyed Pear & Black Assam",
      bake: "Maple Pecan Scone",
      brew: "Home Brew",
      verse: "\u201cBe still, and know that I am God.\u201d",
      ref: "Psalm 46:10",
      question: "What did you notice today that no one asked you about?"
    },
    {
      tea: "Rooibos & Orange Peel",
      bake: "Buttermilk Rusks",
      brew: "Home Brew",
      verse: "\u201cHe leads me beside still waters.\u201d",
      ref: "Psalm 23:2",
      question: "What would you do with one quiet hour?"
    },
    {
      tea: "Chamomile & Lemon",
      bake: "Shortbread",
      brew: "Home Brew",
      verse: "\u201cLet the peace of Christ rule in your hearts.\u201d",
      ref: "Colossians 3:15",
      question: "What are you carrying, and what could you put down?"
    },
    {
      tea: "Green Rooibos & Ginger",
      bake: "Lemon Biscuits",
      brew: "Home Brew",
      verse: "\u201cThis is the day the Lord has made.\u201d",
      ref: "Psalm 118:24",
      question: "What is one small hope you are holding on to?"
    },
    {
      tea: "Black Tea & Cinnamon",
      bake: "Koeksister",
      brew: "Home Brew",
      verse: "\u201cThy word is a lamp unto my feet, and a light unto my path.\u201d",
      ref: "Psalm 119:105",
      question: "What has been a steady light for you this season?"
    },
    {
      tea: "Red Bush & Vanilla",
      bake: "Melktert",
      brew: "Home Brew",
      verse: "\u201cThe Lord is my shepherd; I shall not want.\u201d",
      ref: "Psalm 23:1",
      question: "What is enough for you just now?"
    }
  ];

  function put(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  var tonight = nights[new Date().getDay()];
  put("tea", tonight.tea);
  put("bake", "Today\u2019s bake: " + tonight.bake);
  put("brew", "Coffee: " + tonight.brew);
  put("verse", tonight.verse);
  put("verse-ref", "\u2014 " + tonight.ref);
  put("question", tonight.question);
})();
