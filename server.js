
const express = require("express");

const app = express();
const PORT = 3000;

// 1. Middleware: Read JSON request bodies
app.use(express.json());

// 2. In-memory storage
const links = [];

// 3. Generate unique 6-character short codes
function makeCode() {
    const characters =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let code;

    do {
        code = "";

        for (let i = 0; i < 6; i++) {
            const randomIndex = Math.floor(
                Math.random() * characters.length
            );

            code += characters[randomIndex];
        }
    } while (links.some(link => link.code === code));

    return code;
}

// 4. Validate URLs
function isValidUrl(value) {
    try {
        const parsedUrl = new URL(value);

        return (
            parsedUrl.protocol === "http:" ||
            parsedUrl.protocol === "https:"
        );
    } catch {
        return false;
    }
}

// 5. Home route
app.get("/", (req, res) => {
    res.status(200).send("URL Shortener API is running!");
});

// 6. Create a shortened URL
app.post("/api/links", (req, res) => {
    const { url } = req.body || {};

    if (!url) {
        return res.status(400).json({
            message: "URL is required"
        });
    }

    if (typeof url !== "string" || !isValidUrl(url)) {
        return res.status(400).json({
            message: "Please provide a valid HTTP or HTTPS URL"
        });
    }

    const code = makeCode();

    const newLink = {
        code,
        url,
        createdAt: new Date()
    };

    links.push(newLink);

    return res.status(201).json({
        message: "Short URL created successfully",
        shortUrl: `http://localhost:${PORT}/${code}`,
        data: newLink
    });
});

// 7. Get all shortened URLs
app.get("/api/links", (req, res) => {
    res.status(200).json(links);
});

// 8. Redirect using short code
app.get("/:code", (req, res) => {
    const code = req.params.code;

    const link = links.find(item => item.code === code);

    if (!link) {
        return res.status(404).json({
            message: "Short URL not found"
        });
    }

    return res.redirect(link.url);
});

// 9. Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
