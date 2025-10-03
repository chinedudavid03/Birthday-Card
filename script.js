function openForm(){
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("wishForm").classList.remove("hidden");
  }

  function toggleAccount(){
    const box = document.getElementById("accountBox");
    box.classList.toggle("hidden");
  }

  document.getElementById("wishForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert(" Thank You Very Much, " + document.getElementById("name").value  +" Really Appricate😋");
    this.reset();
  });