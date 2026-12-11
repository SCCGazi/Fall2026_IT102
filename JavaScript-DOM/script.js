
function displayName()
{
    //outputHeader is the id. document function uses innerHTML property of the getElementById() method
    //it gets the element by particular ID, change the text by using innerHTML function
    document.getElementById("outputHeader").innerHTML = "Submitted Form"
    
    //Retrieve HTML elements
    document.getElementById("placeholder1").innerHTML = "First Name: "
    let name = document.getElementById("firstName");
    let output_name = document.getElementById("outputName");

    document.getElementById("placeholder2").innerHTML = "Last Name: "
    let lastName = document.getElementById("lastName");
    let output_lastName = document.getElementById("outputLastName");

    document.getElementById("placeholder3").innerHTML = "Favorite Programin Language: "
    let favorite = document.getElementById("favorite");
    let output_favorite = document.getElementById("outputFavorite");
    
    output_name.textContent = name.value;
    output_lastName.textContent = lastName.value;
    output_favorite.textContent = favorite.value;  
}

//html page in client sends a request to server such as display name.
//this is an event driven program and event run a function.
//event handler is a button click.
//event handler for displayName() function is submit button click.
document.getElementById("submit").addEventListener("click",displayName);