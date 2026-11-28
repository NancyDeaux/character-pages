## API
The API used is the Rick and Morty API: [[https://rickandmortyapi.com/api](https://rickandmortyapi.com/api)

## How Paging Works
- **What does ?page= in the URL do?**
The `?page=` in the URL specifies which page of data to fetch from the API. Each page contains a subset of characters.

- **What does your page variable do when someone clicks Next?**
The `page` variable increments by 1 when the "Next" button is clicked, and the `loadPage` function fetches the data for the new page.

- **How does your code know there are 42 pages, and how do you buttons stop at the ends?**
The total number of pages is calculated using the `data.info.count` property from the API, divided by the number of characters per page (20). The "Previous" button is disabled when on page 1, and the "Next" button is disabled when on the last page.

## Live site
[]
