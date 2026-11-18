//This is a function that is called when alert is activated
//it accepts one parameter. 
function assignedScore(score) 
{
    //This logic is validation of the score between zero and hundred
    if (score < 0 || score > 100) 
    {
        return "Please enter a score between 0 and 100.";
    }
    //This section of the logic examines the given score based on letter score
    if(score >= 95)
    {
        return "You grade is A";
    }
    else if(score >= 85)
    {
        return "You grade is B";
    }
    else if(score >= 75)
    {
        return "You grade is C";
    }
    else if(score >= 65)
    {
        return "You grade is D";
    }
    else
    {
        return "You grade is F";
    }
}
//it prompt user to enter a score and assign the value to score variable
const score = prompt("Enter a score: ") 
// this is a pop up screen which shows returned value from the function.
alert(assignedScore(score));
