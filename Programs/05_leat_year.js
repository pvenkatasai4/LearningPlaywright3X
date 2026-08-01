const year = 1904;
if(year % 100 == 0)
{
	if(year % 400 == 0)
	{
		console.log("yes");
	}
	else
	{
		console.log("no");
	}
}
else if (year % 4 == 0)
{
	console.log("yes");
}
else
{
    console.log("no");
}

