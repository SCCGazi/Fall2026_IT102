//Decleration of current, target inventory variables and initialize their values.
let currentInventory = 3;

let targetInventory = 10;

//Begining message appears when the program runs.
console.log("Restocking Milk...\n");

//while loop checks if current inventory is less than target inventory,
//which is a boolean operation. if it is true, it executes codes below.
//It itirates currentInventory untill the boolean becomes false which is
//current inventory is not less than target inventory.
while(currentInventory < targetInventory)

{
    //This code increase current inventory one time.
    currentInventory++;

    //It prints current inventory on the screen.
    console.log(currentInventory)
}

//The message appears just before the program ends.
console.log("\nInventory restocking complete!");

