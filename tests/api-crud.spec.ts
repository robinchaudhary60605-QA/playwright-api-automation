import { test, expect } from "@playwright/test";

test("Get Tags in This Website", async ({ request }) => {
  const responseHeaderObject = await request.get(
    "https://conduit-api.bondaracademy.com/api/tags",
  );
  // console.log(responseHeaderObject);
  const responseJson = await responseHeaderObject.json();
  console.log(responseJson);
  expect(responseHeaderObject.status()).toEqual(200);
  expect(responseJson.tags[0]).toEqual("Test");
  /*assertion does not return a value; it only validates or throws an error,expect() returns a matcher object,.toEqual() returns void / undefined*/
  console.log(`first tag is ${responseJson.tags[0]}`);

  expect(responseJson.tags.length).toEqual(
    10,
  ); /*.toEqual(12) is a matcher function Internally, it does something like:
    if (actualValue <= expectedValue) {
        // test passes
    } else {
        throw new Error(`Expected ${actualValue} to be less than or equal to ${expectedValue}`);
    }*/
  console.log(`Number of tag is ${responseJson.tags.length}`);
});
test("Get Articles", async ({ request }) => {
  const responseHeaderObject = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0",
  );
  const responseJson = await responseHeaderObject.json();
  console.log(responseJson);
  expect(responseHeaderObject.status()).toEqual(200);
  expect(responseJson.articles.length).toEqual(10);
  expect(responseJson.articles[0].title).toEqual(
    "Discover Bondar Academy: Your Gateway to Efficient Learning",
  );
  expect(responseJson.articles[0].slug).toEqual(
    "Discover-Bondar-Academy:-Your-Gateway-to-Efficient-Learning-1",
  );
  //
  expect(responseJson.articles[1].title).toEqual(
    "The value of pre-recorded video classes. The most efficient approach to tranfer the knowledge",
  );
  expect(responseJson.articles[1].slug).toEqual(
    "The-value-of-pre-recorded-video-classes.-The-most-efficient-approach-to-tranfer-the-knowledge-1",
  );
});
let token: string; // we did it so that token can be globally accessible to all test cases
test.beforeAll(async({request})=>{
   const responseHeaderObject = await request.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: {
          email: "robinchaudhary60605@gmail.com",
          password: "Playwright123@",
        },
      },
    },
  );
  const responseJson = await responseHeaderObject.json();
 token = "Token " + responseJson.user.token;
})
test("Post Request to Get Token and create article", async ({ request }) => {
//   const responseHeaderObject = await request.post(
//     "https://conduit-api.bondaracademy.com/api/users/login",
//     {
//       data: {
//         user: {
//           email: "robinchaudhary60605@gmail.com",
//           password: "Playwright123@",
//         },
//       },
//     },
//   );
//   const responseJson = await responseHeaderObject.json();
  // console.log(responseJson);
//   const token = "Token " + responseJson.user.token;
  // console.log(`My Token is: ${token}`);
  const responseHeader = await request.post(
    "https://conduit-api.bondaracademy.com/api/articles/",
    {
      data: {
        article: {
          title: "POST REQUEST TO CREATE ARTICLE BY RSA",
          description: "Article Creation using Post Request",
          body: "I am going to create a post request using playwright to create an article.",
          tagList: ["Test Post Request"],
        },
      },
      headers: {
        Authorization: token,
      },
    },
  );
  const responseArticle = await responseHeader.json();
  console.log(responseArticle);
  
  // To check whether the article  has been created using Get Request
  const getArticle= await request.get('https://conduit-api.bondaracademy.com/api/articles/',{
    headers:{
        Authorization: token,
    }
  });
  const getArticleResponse = await getArticle.json();
  expect(getArticleResponse.articles[0].title).toEqual('POST REQUEST TO CREATE ARTICLE BY RSA');
  const slugID= getArticleResponse.articles[0].slug;

  // Making Put Request to Update Article, this part is being added.
  const updatedArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`,{
    data:{
  "article": {
    "title": "Modified ART",
    "description": "mu",
    "body": "mu",
    "tagList": [
      " mug",
      " muy",
      " mud"
    ],
    "slug": "mu-modifY-44335"
  }
},
    headers:{
      Authorization: token
    }
  })
  const getUpdatedArticleResponse = await updatedArticleResponse.json();
  const updatedSlugID = getUpdatedArticleResponse.article.slug;

  
  // console.log(`Slug ID of the articles is: ${slugID}`);// Slug ID will be used to delete the recent created article
  const deleteResponseObject = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${updatedSlugID}`,{
    headers:{
      Authorization: token
    }
  })
  expect(deleteResponseObject.status()).toEqual(204)

});

