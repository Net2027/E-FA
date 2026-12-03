(function(){
  try{
    var t=localStorage.getItem("efa_theme")||"dark";
    document.documentElement.dataset.theme=t;
    var p=location.pathname||"";
    var isPanel=/panel\.html$/i.test(p);
    if(!isPanel && localStorage.getItem("efa_token") && localStorage.getItem("efa_user")){
      location.replace("panel.html");
    }
  }catch(e){
    document.documentElement.dataset.theme="dark";
  }
})();
