import express, { Request, Response } from "express";

const app = express();
const port = 3002;

// 임시 데이터 저장소 (메모리)
let users: Array<{ id: number; name: string; email: string; age: number }> = [
    { id: 1, name: "홍길동", email: "hong@example.com", age: 25 },
    { id: 2, name: "김철수", email: "kim@example.com", age: 30 },
];

let nextId = 3;

// 미들웨어
app.use(express.json());

// 기본 라우트
app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "서버 공부 시작!",
        endpoints: {
            "GET /": "이 메시지",
            "GET /users": "사용자 목록",
            "GET /users/:id": "특정 사용자",
            "POST /users": "사용자 추가",
            "PUT /users/:id": "사용자 수정",
            "DELETE /users/:id": "사용자 삭제",
        },
    });
});

// 모든 사용자 조회
app.get("/users", (req: Request, res: Response) => {
    const id = req.query.id ? Number(req.query.id) : undefined;

    if (id !== undefined) {
        const user = users.find((u) => u.id === id);

        if (user) {
            return res.json(user);
        }

        return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
    }

    res.json(users);
});

// 특정 사용자 조회
app.get("/users/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const user = users.find((u) => u.id === id);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
    }
});

// 사용자 추가
app.post("/users", (req: Request, res: Response) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res
            .status(400)
            .json({ error: "이름, 이메일, 나이는 필수입니다" });
    }

    const newUser = { id: nextId++, name, email, age };
    users.push(newUser);

    res.status(201).json(newUser);
});

// 사용자 수정
app.put("/users/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { name, email, age } = req.body;

    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
    }

    users[userIndex] = { id, name, email, age };
    res.json(users[userIndex]);
});

// 사용자 삭제
app.delete("/users/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ error: "사용자를 찾을 수 없습니다" });
    }

    users.splice(userIndex, 1);
    res.json({ message: "사용자가 삭제되었습니다" });
});

// 서버 시작
app.listen(port, () => {
    console.log(`🚀 서버가 http://localhost:${port}에서 실행 중입니다!`);
    console.log(`📚 서버 기초 개념 학습을 시작하세요!`);
});
