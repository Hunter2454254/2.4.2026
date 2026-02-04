 $(function(){
     var $para = $('p')
     var $title = $('#mainTitle');
     var $info = $('.info');
     var $btn1 = $('#hideBtn');
     var $btn2 = $('#showBtn');
     
     $btn1.on('click', function(){$para.hide();});
     $btn2.on('click', function(){$para.show();});
 });