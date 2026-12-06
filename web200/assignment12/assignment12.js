/*
    Alice Zahora
    Class: Web 200
    Assignment: 12
    Date: 12/06/2026
*/

getComments();

//get comments using fetch and JSONPlaceholder
async function getComments()
{
    try
    {
        const fetchResponse = await fetch("https://jsonplaceholder.typicode.com/comments");

        //throw error if fetch returns error
        if(!fetchResponse.ok)
        {
            throw new Error("Error: " + fetchResponse.status);
        }

        const comments = await fetchResponse.json();
        createElements(comments);
    }
    //output error message
    catch(error)
    {
        console.error(error);
    }
}
function createElements(comments)
{
    comments.forEach(singleComment => {
        for (const key in singleComment) {
            if (!Object.hasOwn(singleComment, key)) continue;

            const value = singleComment[key];
        }
    });
}
