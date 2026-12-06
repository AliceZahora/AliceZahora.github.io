/*
    Alice Zahora
    Class: Web 200
    Assignment: 12
    Date: 12/06/2026
*/

getComments();


const thumbs = document.getElementsByClassName("thumbs");

//add click effect to icon
for(let i = 0; i != 2; i++)
{
    thumbs[i].addEventListener("click", function ()
    {
        //get sibling thumb
        let siblingThumb = thumbs[2 - (i + 1)];
        let counter = thumbs[i].nextElementSibling;

        //reverse state of icon
        if(thumbs[i].classList.contains("fa-solid"))
        {
            thumbs[i].classList.remove("fa-solid");
            thumbs[i].classList.add("fa-regular");

            //decrease like or dislike amount
            counter.innerHTML = parseInt(counter.innerHTML) - 1;
        }
        else
        {
            //if sibling is "checked", simulate click to uncheck it
            if(siblingThumb.classList.contains("fa-solid"))
            {
                siblingThumb.click();
            }

            //increase like or dislike amount
            thumbs[i].classList.remove("fa-regular");
            thumbs[i].classList.add("fa-solid");

            counter.innerHTML = parseInt(counter.innerHTML) + 1;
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
