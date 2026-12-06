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
    const commentSection = document.getElementById("commentSection");

    comments.forEach(singleComment => {
        let comment = document.createElement("div");
        comment.classList.add("comment");

        let commentDetails = document.createElement("div");
        commentDetails.classList.add("commentDetails");

        let body;

        for (const key in singleComment) {
            if (!Object.hasOwn(singleComment, key)) continue;

            const value = singleComment[key];

            let newP = document.createElement("p");
            newP.classList.add(key);

            if(key != "body")
            {
                commentDetails.appendChild(newP);
            }
            else
            {
                body = newP;
            }
        }

        comment.appendChild(commentDetails);
        comment.appendChild(body);
        commentSection.appendChild(comment);
    });
}
