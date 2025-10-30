$(document).ready(function(){

    $("#hide").click(function(){
        $("p").hide(2000)
    })

     $("#show").click(function(){
        $("p").show(2000)
    })

     $("#toggle").click(function(){
        $("p").toggle(2000)
    })
      
   $("#fadeout").click(function(){
        $("p").fadeOut(2000)
    })
   $("#fadein").click(function(){
        $("p").fadeIn(2000)
    })
   $("#fadetoggle").click(function(){
        $("p").fadeToggle(2000)
    })
    $("#fadeto").click(function(){
        $("p").fadeTo(2000, 0.5)
    })
     $("#slideup").click(function(){
        $("p").slideUp(2000)
    })
     $("#slidedown").click(function(){
        $("p").slideDown(2000)
    })
      $("#slidetoggle").click(function(){
        $("p").slideToggle(2000)

        let item = ["xml/json","adv js","mysq","laraya"]
        let index = 0
    })
      $("#appened").click(function(){

        if(index < item.lenght){

            $("#list").appened("<i>" + item[index] + "</i>")
            index++
        }else{
            alert("item added")
        }
    
    })
      $("#prepened").click(function(){
        
        if(index < item.lenght){

            $("#list").appened("<i>" + item[index] + "</i>")
            index++
        }else{
            alert("item added")
        }
    })

})