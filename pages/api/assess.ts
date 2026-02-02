import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
// @ts-ignore - learnosity-sdk-nodejs doesn't have TypeScript definitions
import Learnosity from "learnosity-sdk-nodejs";
import config from "@/lib/config";
import type { ItemsAPIRequest, ItemsAPIResponse } from "@/lib/types";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { user: customUser } = req.query;

    const userId =
      (customUser as string) || `demo-user-${uuidv4()}`;
    const sessionId = `demo-session-${uuidv4()}`;

    const itemsRequest: ItemsAPIRequest = {
      user_id: userId,
      session_id: sessionId,
      activity_id: "assessment-demo",
      name: "Assessment Demo",
      rendering_type: "assess",
      type: "submit_practice",
      config: {
        time: {
          max_time: 1500,
          limit_type: "soft",
          show_pause: true,
          show_time: true,
        },
      },
      items: ["Demo3", "Demo6", "Demo7", "Demo8", "Demo9", "Demo10"],
    };

    const learnositySDK = new Learnosity();
    const initOptions = learnositySDK.init(
      "items",
      {
        consumer_key: config.consumerKey,
        domain: config.domain,
      },
      config.consumerSecret,
      itemsRequest,
    );

    const response: ItemsAPIResponse = {
      security: JSON.stringify(initOptions.security),
      request: JSON.stringify(initOptions.request),
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Error initializing Items API:", error);
    return res.status(500).json({ error: "Failed to initialize Items API" });
  }
}
