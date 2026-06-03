const request = require("supertest");
const app = require("./index");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

// Mock Mongoose models
jest.mock("./model/HoldingsModel", () => ({
  HoldingsModel: {
    find: jest.fn(),
  },
}));

jest.mock("./model/PositionsModel", () => ({
  PositionsModel: {
    find: jest.fn(),
  },
}));

jest.mock("./model/OrdersModel", () => {
  const mockSave = jest.fn();
  const mockConstructor = jest.fn().mockImplementation(() => ({
    save: mockSave,
  }));
  return {
    OrdersModel: Object.assign(mockConstructor, {
      find: jest.fn(),
    }),
  };
});

describe("Backend API Endpoints", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /allHoldings", () => {
    test("should return all holdings", async () => {
      const mockHoldings = [{ name: "INFY", qty: 2, avg: 1350.5 }];
      HoldingsModel.find.mockResolvedValue(mockHoldings);

      const response = await request(app).get("/allHoldings");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockHoldings);
      expect(HoldingsModel.find).toHaveBeenCalledWith({});
    });

    test("should return 500 status on database error", async () => {
      HoldingsModel.find.mockRejectedValue(new Error("DB Error"));

      const response = await request(app).get("/allHoldings");

      expect(response.status).toBe(500);
      expect(response.text).toBe("Error fetching holdings");
    });
  });

  describe("GET /allPositions", () => {
    test("should return all positions", async () => {
      const mockPositions = [{ name: "EVEREADY", qty: 2, product: "CNC" }];
      PositionsModel.find.mockResolvedValue(mockPositions);

      const response = await request(app).get("/allPositions");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockPositions);
      expect(PositionsModel.find).toHaveBeenCalledWith({});
    });

    test("should return 500 status on database error", async () => {
      PositionsModel.find.mockRejectedValue(new Error("DB Error"));

      const response = await request(app).get("/allPositions");

      expect(response.status).toBe(500);
      expect(response.text).toBe("Error fetching positions");
    });
  });

  describe("GET /allOrders", () => {
    test("should return all orders", async () => {
      const mockOrders = [{ name: "INFY", qty: 5, price: 1500, mode: "BUY" }];
      OrdersModel.find.mockResolvedValue(mockOrders);

      const response = await request(app).get("/allOrders");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockOrders);
      expect(OrdersModel.find).toHaveBeenCalledWith({});
    });

    test("should return 500 status on database error", async () => {
      OrdersModel.find.mockRejectedValue(new Error("DB Error"));

      const response = await request(app).get("/allOrders");

      expect(response.status).toBe(500);
      expect(response.text).toBe("Error fetching orders");
    });
  });

  describe("POST /newOrder", () => {
    test("should save new order and return success message", async () => {
      const orderData = { name: "TCS", qty: 10, price: 3000, mode: "BUY" };
      
      const response = await request(app)
        .post("/newOrder")
        .send(orderData);

      expect(response.status).toBe(200);
      expect(response.text).toBe("Order saved!");
      expect(OrdersModel).toHaveBeenCalledWith({
        name: orderData.name,
        qty: orderData.qty,
        price: orderData.price,
        mode: orderData.mode,
      });
    });

    test("should return 500 status on save error", async () => {
      // Setup mock to fail on save
      const mockSave = jest.fn().mockRejectedValue(new Error("Save Error"));
      OrdersModel.mockImplementationOnce(() => ({
        save: mockSave,
      }));

      const response = await request(app)
        .post("/newOrder")
        .send({ name: "TCS" });

      expect(response.status).toBe(500);
      expect(response.text).toBe("Error saving order");
    });
  });
});
