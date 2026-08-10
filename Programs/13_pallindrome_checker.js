let originalString = "madamam";
let reversedString = "";
for(let i = originalString.length -1; i>=0; i-- )
{
    reversedString+= originalString[i]
}
if(originalString===reversedString)
{
    console.log("YES")
}
else
{
    console.log("NO")
}