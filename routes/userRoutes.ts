import { Request, Response, Router } from "express";
import {
    createUser,
    deleteUser,
    getUserById,
    listUsers,
    updateUser,
} from "../services/userService";

const router = Router();

function parseId(value: string): number | null {
    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
        return null;
    }

    return id;
}

function getRouteId(value: string | string[] | undefined): number | null {
    if (typeof value !== "string") {
        return null;
    }

    return parseId(value);
}

router.get("/", async (req: Request, res: Response) => {
    try {
        const users = await listUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users." });
    }
});

router.post("/", async (req: Request, res: Response) => {
    try {
        const { name, email, age } = req.body;
        const user = await createUser({ name, email, age });
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: "Failed to create user." });
    }
});

router.get("/:id", async (req: Request, res: Response) => {
    try {
        const id = getRouteId(req.params.id);

        if (id === null) {
            return res.status(400).json({ error: "Invalid user id." });
        }

        const user = await getUserById(id);

        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        return res.json(user);
    } catch (error) {
        return res.status(500).json({ error: "Failed to fetch user." });
    }
});

router.put("/:id", async (req: Request, res: Response) => {
    try {
        const id = getRouteId(req.params.id);

        if (id === null) {
            return res.status(400).json({ error: "Invalid user id." });
        }

        const { name, email, age } = req.body;
        const user = await updateUser(id, { name, email, age });

        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }

        return res.json(user);
    } catch (error) {
        return res.status(400).json({ error: "Failed to update user." });
    }
});

router.delete("/:id", async (req: Request, res: Response) => {
    try {
        const id = getRouteId(req.params.id);

        if (id === null) {
            return res.status(400).json({ error: "Invalid user id." });
        }

        const deleted = await deleteUser(id);

        if (!deleted) {
            return res.status(404).json({ error: "User not found." });
        }

        return res.json({ message: "User deleted." });
    } catch (error) {
        return res.status(500).json({ error: "Failed to delete user." });
    }
});

export default router;
