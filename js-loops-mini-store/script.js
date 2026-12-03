//If the program needs to hold too many items, creating a variable for each item is time consuming.
//An array is able to hold all the inventory items.

//Initialization of the array
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples"];

console.log("Store Inventory:");
//First array have index of zero that's why zero is first to count in an array.
//"For loop" checks the condition on every itiration untill it matches the assigned condition
//on the loop.
//Inventory.length method contains an integer which is length of the array, 
//It helps to assign length of an array. It is used in example below which represents
//upper limit in a for loop thus if counter(i) will increase as long as it is less than
// length of the inventory. "For loop" stops when counter(i) is not less than
// the lenght of the array.

//Condition of the array 
for (let i = 0; i < inventory.length; i++) 
{//update
    console.log(inventory[i]);
}