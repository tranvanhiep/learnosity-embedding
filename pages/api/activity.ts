import type { NextApiRequest, NextApiResponse } from "next";
// @ts-ignore - learnosity-sdk-nodejs doesn't have TypeScript definitions
import Learnosity from "learnosity-sdk-nodejs";
import config from "@/lib/config";
import type { AuthorAPIRequest, AuthorAPIResponse } from "@/lib/types";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { id } = req.query;
    const activityId = id as string;

    if (!activityId) {
      return res.status(400).json({ error: "Activity ID is required" });
    }

    const authorRequest: AuthorAPIRequest = {
      mode: "activity_edit",
      reference: activityId,
      user: {
        id: config.user.id,
        email: config.user.email,
      },
    };

    const learnositySDK = new Learnosity();
    const initOptions = learnositySDK.init(
      "author",
      {
        consumer_key: config.consumerKey,
        domain: config.domain,
      },
      config.consumerSecret,
      authorRequest,
    );

    const response: AuthorAPIResponse = {
      security: JSON.stringify(initOptions.security),
      request: JSON.stringify(initOptions.request),
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Error initializing Author API:", error);
    return res.status(500).json({ error: "Failed to initialize Author API" });
  }
}
