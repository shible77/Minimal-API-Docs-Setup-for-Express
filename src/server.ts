import app from "./app";

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
  console.log("Swagger docs: http://localhost:5000/docs");
});
