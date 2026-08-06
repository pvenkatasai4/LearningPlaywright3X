const arr = [80,76,100,3847,1,6,3];
// Write your solution here
for (let i = 0; i < arr.length; i++)
{

    for (let j = i+1; j < arr.length; j++)
    {
        if (arr[i] < arr[j])
        {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}

console.log(arr.join(" "));