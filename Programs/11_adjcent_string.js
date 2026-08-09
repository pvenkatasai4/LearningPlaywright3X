let adjacent = "abbaca";
let stack = [];
for (let i = 0; i<adjacent.length; i++)
{
    if (stack.length>0 && stack[stack.length-1] === adjacent[i])
    {
        stack.pop();
    }
    else
    {
        stack.push(adjacent[i]);
    }
}

if (stack.length === 0)
{
    console.log("EMPTY");
}
else
{
    console.log(stack.join(""));
}