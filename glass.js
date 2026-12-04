(function(){
  var h=document.documentElement;
  function set(on){
    try{localStorage.setItem("glass",on?"1":"0");}catch(e){}
    if(on)h.setAttribute("data-glass","");else h.removeAttribute("data-glass");
  }
  var on=false;
  try{on=localStorage.getItem("glass")==="1";}catch(e){}
  set(on);
  document.addEventListener("DOMContentLoaded",function(){
    var th=document.getElementById("themes");
    if(!th)return;
    var row=document.createElement("div");row.className="segs";
    var b=document.createElement("button");
    function draw(){
      var o=h.hasAttribute("data-glass");
      b.className="seg"+(o?" on":"");
      b.textContent="💎 Liquid Glass: "+(o?"включён":"выключен");
    }
    b.onclick=function(){set(!h.hasAttribute("data-glass"));draw();};
    draw();row.appendChild(b);
    th.parentNode.insertBefore(row,th.nextSibling);
  });
})();
