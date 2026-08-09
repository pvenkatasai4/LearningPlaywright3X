let str = "hello world";
let name = str.toLowerCase();
let vowels = 0;
let consonants = 0;
for(let i = 0; i<name.length; i++)
{
    if (name[i] === ' ')
    {
        continue;
    }
    if (name[i] === 'a' || name[i] === 'e' || name[i] === 'i' || name[i] === 'o' || name[i] === 'u')
    {
        vowels++
    }
    else
    {
        consonants++
    }

}
console.log(`Vowels: ${vowels}`);
console.log(`Consonants: ${consonants}`);