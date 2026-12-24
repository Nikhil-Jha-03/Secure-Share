// src/index.ts
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

// src/config/config.ts
import { configDotenv } from "dotenv";
configDotenv({
  path: "./.env",
  quiet: true
});
if (!process.env.PORT) {
  throw new Error("PORT environment variable is required");
}
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}
var config = {
  PORT: process.env.PORT,
  JWT_SECRET: process.env.JWT_SECRET
};
var config_default = config;

// src/features/auth/auth-route.ts
import { Router } from "express";

// src/features/auth/auth-service.ts
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// src/config/prisma.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

// src/generated/prisma/client.ts
import "process";
import * as path from "path";
import { fileURLToPath } from "url";
import "@prisma/client/runtime/client";

// src/generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config2 = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "postgresql",
  "inlineSchema": 'model User {\n  id       Int     @id @default(autoincrement())\n  name     String\n  email    String  @unique\n  password String?\n}\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../src/generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config2.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config2.parameterizationSchema = {
  strings: JSON.parse('["where","User.findUnique","User.findUniqueOrThrow","orderBy","cursor","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_count","_avg","_sum","_min","_max","User.groupBy","User.aggregate","AND","OR","NOT","id","name","email","password","equals","in","notIn","lt","lte","gt","gte","contains","startsWith","endsWith","not","set","increment","decrement","multiply","divide"]'),
  graph: "MgsQBxwAACYAMB0AAAQAEB4AACYAMB8CAAAAASABACgAISEBAAAAASIBACkAIQEAAAABACABAAAAAQAgBxwAACYAMB0AAAQAEB4AACYAMB8CACcAISABACgAISEBACgAISIBACkAIQEiAAAqACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAEHwIAAAABIAEAAAABIQEAAAABIgEAAAABAQgAAAkAIAQfAgAAAAEgAQAAAAEhAQAAAAEiAQAAAAEBCAAACwAwAQgAAAsAMAQfAgAyACEgAQAwACEhAQAwACEiAQAxACECAAAAAQAgCAAADgAgBB8CADIAISABADAAISEBADAAISIBADEAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBhUAACsAIBYAACwAIBcAAC8AIBgAAC4AIBkAAC0AICIAACoAIAccAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAcACEiAQAdACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAccAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAcACEiAQAdACENFQAAIgAgFgAAJQAgFwAAIgAgGAAAIgAgGQAAIgAgIwIAAAABJAIAAAAEJQIAAAAEJgIAAAABJwIAAAABKAIAAAABKQIAAAABLQIAJAAhDhUAACIAIBgAACMAIBkAACMAICMBAAAAASQBAAAABCUBAAAABCYBAAAAAScBAAAAASgBAAAAASkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BACEAIQ4VAAAfACAYAAAgACAZAAAgACAjAQAAAAEkAQAAAAUlAQAAAAUmAQAAAAEnAQAAAAEoAQAAAAEpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAeACEOFQAAHwAgGAAAIAAgGQAAIAAgIwEAAAABJAEAAAAFJQEAAAAFJgEAAAABJwEAAAABKAEAAAABKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAHgAhCCMCAAAAASQCAAAABSUCAAAABSYCAAAAAScCAAAAASgCAAAAASkCAAAAAS0CAB8AIQsjAQAAAAEkAQAAAAUlAQAAAAUmAQAAAAEnAQAAAAEoAQAAAAEpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAgACEOFQAAIgAgGAAAIwAgGQAAIwAgIwEAAAABJAEAAAAEJQEAAAAEJgEAAAABJwEAAAABKAEAAAABKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAIQAhCCMCAAAAASQCAAAABCUCAAAABCYCAAAAAScCAAAAASgCAAAAASkCAAAAAS0CACIAIQsjAQAAAAEkAQAAAAQlAQAAAAQmAQAAAAEnAQAAAAEoAQAAAAEpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAjACENFQAAIgAgFgAAJQAgFwAAIgAgGAAAIgAgGQAAIgAgIwIAAAABJAIAAAAEJQIAAAAEJgIAAAABJwIAAAABKAIAAAABKQIAAAABLQIAJAAhCCMIAAAAASQIAAAABCUIAAAABCYIAAAAAScIAAAAASgIAAAAASkIAAAAAS0IACUAIQccAAAmADAdAAAEABAeAAAmADAfAgAnACEgAQAoACEhAQAoACEiAQApACEIIwIAAAABJAIAAAAEJQIAAAAEJgIAAAABJwIAAAABKAIAAAABKQIAAAABLQIAIgAhCyMBAAAAASQBAAAABCUBAAAABCYBAAAAAScBAAAAASgBAAAAASkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BACMAIQsjAQAAAAEkAQAAAAUlAQAAAAUmAQAAAAEnAQAAAAEoAQAAAAEpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAgACEAAAAAAAABLgEAAAABAS4BAAAAAQUuAgAAAAEvAgAAAAEwAgAAAAExAgAAAAEyAgAAAAEAAAAABRUABhYABxcACBgACRkACgAAAAAABRUABhYABxcACBgACRkACgECAQIDAQUGAQYHAQcIAQkKAQoMAgsNAwwPAQ0RAg4SBBETARIUARMVAhoYBRsZCw"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config2.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config2);
}

// src/generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// src/generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/config/prisma.ts
var connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required");
}
var globalForPrisma = globalThis;
var prisma = globalForPrisma.prisma ?? new PrismaClient({
  adapter: new PrismaPg({ connectionString })
});
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

// src/features/auth/auth-schema.ts
import { z } from "zod";
var email = z.string().trim().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).toLowerCase();
var loginSchema = z.object({
  email,
  password: z.string().min(1)
});
var registerSchema = z.object({
  name: z.string().trim().min(1),
  email,
  password: z.string().min(8).refine((password) => Buffer.byteLength(password, "utf8") <= 72)
});

// src/features/auth/auth-service.ts
var loginService = async (req, _res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return {
      success: false,
      statusCode: 400,
      message: "A valid email and password are required"
    };
  }
  const { email: email2, password } = parsed.data;
  try {
    const user = await prisma.user.findUnique({
      where: { email: email2 }
    });
    if (!user?.password || !await bcrypt.compare(password, user.password)) {
      return {
        success: false,
        statusCode: 401,
        message: "Invalid email or password"
      };
    }
    const token = jwt.sign({}, config_default.JWT_SECRET, {
      subject: String(user.id),
      expiresIn: "1h",
      algorithm: "HS256"
    });
    _res.setHeader("Authorization", `Bearer ${token}`);
    return {
      success: true,
      message: "Login successful",
      data: {
        user: { id: user.id, name: user.name, email: user.email },
        token
      }
    };
  } catch {
    return {
      success: false,
      statusCode: 500,
      message: "Unable to log in. Please try again"
    };
  }
};
var registerService = async (req, _res) => {
  console.log("Hello");
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    const hasInvalidIdentity = parsed.error.issues.some(
      (issue) => issue.path[0] !== "password"
    );
    return {
      success: false,
      statusCode: 400,
      message: hasInvalidIdentity ? "Name and a valid email are required" : "Password must be at least 8 characters"
    };
  }
  const { name, email: email2, password } = parsed.data;
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email: email2,
        password: await bcrypt.hash(password, 12)
      },
      select: { id: true, name: true, email: true }
    });
    return {
      success: true,
      message: "Registration successful",
      data: { user }
    };
  } catch (error) {
    console.log(error);
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return {
        success: false,
        statusCode: 409,
        message: "An account with this email already exists"
      };
    }
    return {
      success: false,
      statusCode: 500,
      message: `Unable to register. Please try again , ${error}`
    };
  }
};
var auth_service_default = { loginService, registerService };

// src/utils/responses.ts
var successResponse = (res, statusCode, message, data) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};
var errorResponse = (res, statusCode, message, errors) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};

// src/features/auth/auth-controller.ts
var authController = {
  login: async (req, res) => {
    const result = await auth_service_default.loginService(req, res);
    if (result.success) {
      successResponse(res, 200, result.message, result.data);
    } else {
      errorResponse(res, result.statusCode ?? 400, result.message);
    }
  },
  register: async (req, res) => {
    const result = await auth_service_default.registerService(req, res);
    if (result.success) {
      successResponse(res, 201, result.message, result.data);
    } else {
      errorResponse(res, result.statusCode ?? 400, result.message);
    }
  }
};
var auth_controller_default = authController;

// src/features/auth/auth-route.ts
var router = Router();
router.post("/login", auth_controller_default.login);
router.post("/register", auth_controller_default.register);
var authRouter = router;
var auth_route_default = authRouter;

// src/api/v1/index.ts
import { Router as Router2 } from "express";
var router2 = Router2();
router2.use("/auth", auth_route_default);
var v1_default = router2;

// src/middleware/isLoggedin.ts
import jwt2 from "jsonwebtoken";
function sendErrorResponse(res, message, statusCode) {
  res.status(statusCode).json({
    success: false,
    message
  });
}
var isLoggedIn = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return sendErrorResponse(res, "Missing Authorization header", 401);
    }
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]?.trim()) {
      return sendErrorResponse(
        res,
        "Invalid authorization header format. Use 'Bearer <token>'",
        401
      );
    }
    const token = parts[1];
    if (token.length > 1e3) {
      return sendErrorResponse(
        res,
        "Token exceeds maximum allowed length",
        401
      );
    }
    let decoded;
    try {
      decoded = jwt2.verify(token, config_default.JWT_SECRET, {
        algorithms: ["HS256"]
      });
    } catch (error) {
      if (error instanceof jwt2.TokenExpiredError) {
        return sendErrorResponse(
          res,
          "Token has expired. Please log in again.",
          401
        );
      }
      if (error instanceof jwt2.JsonWebTokenError) {
        return sendErrorResponse(res, "Invalid token", 401);
      }
      throw error;
    }
    if (typeof decoded === "string" || !decoded.sub) {
      return sendErrorResponse(res, "Invalid token payload", 401);
    }
    const userId = Number(decoded.sub);
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return sendErrorResponse(res, "Invalid user ID in token", 401);
    }
    const existingUser = await prisma.user.findUnique({
      where: {
        id: userId
      },
      select: {
        id: true,
        name: true,
        email: true
      }
    });
    if (!existingUser) {
      return sendErrorResponse(
        res,
        "User not found. Token may be invalid.",
        401
      );
    }
    req.user = existingUser;
    next();
  } catch (error) {
    console.error("Authentication middleware error:", error);
    sendErrorResponse(res, "Authentication service unavailable", 500);
  }
};

// src/index.ts
var app = express();
app.use(
  cors({
    // origin:process.env.FRONTEND_URL,
    // methods:["GET","POST","DELETE","PUT"],
    // allowedHeaders:["Content-Type","Authorization"]
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", v1_default);
app.get("/", (req, res) => {
  console.log("hello : ", process.env.DATABASE_URL, "NIKH");
  return res.json({
    message: "Hey no",
    STATUS_CODE: 404
  });
});
app.get("/test", isLoggedIn, (req, res) => {
  return res.json({
    message: "Hey no",
    STATUS_CODE: 200
  });
});
app.listen(config_default.PORT, () => {
});
