let duplicatedString = "venkatasai";
let duplicatesRemoved = "";
for(let i = 0; i<duplicatedString.length;i++)
{
    if(!duplicatesRemoved.includes(duplicatedString[i]))
    {
        duplicatesRemoved+=duplicatedString[i];
    }
}
console.log(duplicatesRemoved);