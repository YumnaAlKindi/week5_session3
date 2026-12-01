// Task 4: renderTags (Medium)
// Show every project as a card with tags and a link.
//
// - For each project create a div with the class "card" and an h3 with the title.
// - For each tag create a span with the class "tag" and append it to the card. Use a second forEach.
// - Create a link with the text "Open" and the href from url, and append it to the card.
// - Append the cards to #grid.
//
// Expected result:
// Two cards. Each has a title, its tags and a link.

const projects = [
  { title: "Shop", tags: ["HTML", "CSS"], url: "https://example.com/shop" },
  { title: "Weather", tags: ["JavaScript"], url: "https://example.com/weather" },
];

const list = document.querySelector("#grid");

//div
projects.forEach((project)=>{
    const div = document.createElement("div");
    div.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = project.title;

    div.append(title)

    //span
    project.tags.forEach((t)=>{
        const span = document.createElement("span");
        span.classList.add("tag");
        span.textContent = t;

        div.append(span);
    });

    //link
      const link = document.createElement("a");
      link.href = project.url
      link.textContent = "Open"

      div.append(link);


    list.append(div)

});





