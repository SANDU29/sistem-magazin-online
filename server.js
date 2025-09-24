const http = require("http");
const url = require("url");

const products = require("./modules/products");
const users = require("./modules/users");

const PORT = 3000;

function checkAdminRole(req) {
  const q = url.parse(req.url, true);
  return q.query.role && q.query.role.toLowerCase() === "admin";
}

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  const q = url.parse(req.url, true);
  const path = q.pathname;

  if (req.method === "GET" && path === "/list") {
    res.end(JSON.stringify(products.getAll()));
  }

  else if (req.method === "GET" && path.startsWith("/details/")) {
    const id = parseInt(path.split("/")[2]);
    const product = products.getById(id);
    if (product) {
      res.end(JSON.stringify(product));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Produsul nu a fost găsit" }));
    }
  }
  else if (req.method === "GET" && path === "/users") {
    res.end(JSON.stringify(users.getAll()));
  }

  else if (req.method === "GET" && path === "/search") {
    const { name, minPrice, maxPrice } = q.query;

    let results = products.getAll();

    if (name) {
      results = results.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    if (minPrice) {
      results = results.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= parseFloat(maxPrice));
    }

    res.end(JSON.stringify(results));
  }

  else if (req.method === "GET" && path.startsWith("/search/name/")) {
    const term = decodeURIComponent(path.split("/")[3] || "");
    const results = products.uppercaseNamePipe(products.searchByName(term));
    res.end(JSON.stringify(results));
  }
  else if (path.startsWith("/admin/")) {
    if (!checkAdminRole(req)) {
      res.statusCode = 403;
      res.end(JSON.stringify({ error: "Acces interzis" }));
      return;
    }

    if (req.method === "PUT" && path.startsWith("/admin/edit/")) {
      const id = parseInt(path.split("/")[3]);
      const product = products.getById(id);
      if (product) {
        let body = "";
        req.on("data", chunk => {
          body += chunk.toString();
        });
        req.on("end", () => {
          const data = JSON.parse(body);
          if (data.name) product.name = data.name;
          if (data.price) product.price = data.price;
          res.end(JSON.stringify({ message: "Produs actualizat", product }));
        });
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Produsul nu a fost găsit" }));
      }
    }
    else if (req.method === "DELETE" && path.startsWith("/admin/delete/")) {
      const id = parseInt(path.split("/")[3]);
      const index = products.getAll().findIndex(p => p.id === id);
      if (index !== -1) {
        const deleted = products.getAll().splice(index, 1);
        res.end(JSON.stringify({ message: "Produs șters", deleted }));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Produsul nu a fost găsit" }));
      }
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Ruta admin nu există" }));
    }
  }

  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta nu există" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server pornit pe http://localhost:${PORT}`);
});
