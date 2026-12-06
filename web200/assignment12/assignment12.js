/*
    Alice Zahora
    Class: Web 200
    Assignment: 12
    Date: 12/06/2026
*/

getComments();

//add click effect to icon
const thumbs = document.getElementsByClassName("thumbs");
for(let i = 0; i != thumbs.length; i++)
{
    thumbs[i].addEventListener("click", function ()
    {
        //reverse state of icon
        if(thumbs[i].classList.contains("fa-solid"))
        {
            thumbs[i].classList.remove("fa-solid");
            thumbs[i].classList.add("fa-regular");
        }
        else
        {
            thumbs[i].classList.remove("fa-regular");
            thumbs[i].classList.add("fa-solid");
        }
    })
}

//get comments using fetch and JSONPlaceholder
async function getComments()
{
    document.getElementById("loading");

    try
    {
        const fetchResponse = await fetch("https://jsonplaceholder.typicode.com/comments");

        //throw error if fetch returns error
        if(!fetchResponse.ok)
        {
            throw new Error("Error: " + fetchResponse.status);
        }

        const comments = await fetchResponse.json();

        //hide loading gif once comments are ready
        loading.style.display = "none";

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

            //skip key if not relevant
            if(key != "name" && key != "email" && key != "body") continue;

            const value = singleComment[key];

            let newP = document.createElement("p");
            //class list item should be the same as key name
            newP.classList.add(key);
            newP.innerHTML = value;

            //for formatting, body needs to be appended differently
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
