$(document).ready(function () {

  $("#schoolForm").on("submit", function (e) {
    e.preventDefault(); 

    var ok = true;

    // Har required field check karo
    $("#schoolForm [required]").each(function () {
      if ($.trim($(this).val()) === "") {
        $(this).addClass("error");
        $(this).siblings(".msg").show();
        ok = false;
      } else {
        $(this).removeClass("error");
        $(this).siblings(".msg").hide();
      }
    });

    if (ok == false) {
      return; 
    }

    
      $("#schoolForm")[0].reset();
      $("#success").show();
    });
  });

});
