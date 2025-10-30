   $(document).ready(function(){

   let item = ["xml/json","adv js","mysq","laraya"]
        let index = 0
    

      $("#append").click(function(){

        if(index < item.length){

            $("#list").append("<li>" + item[index] + "</li>")
            index++
        }else{
            alert("item added")
        }
    
    })
      $("#prepend").click(function(){
        
        if(index < item.length){

            $("#list").prepend("<li>" + item[index] + "</li>")
            index++
        }else{
            alert("item added")
        }
    });

   })