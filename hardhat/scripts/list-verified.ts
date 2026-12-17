// Lists contracts verified on Monad through BlockVision's Sourcify service.
// Requires BLOCKVISION_API_KEY (the same key embedded in the BlockVision RPC URL).
const API_URL =
  "https://api.blockvision.org/v2/monad/verified/contracts?limit=20&ascendingOrder=true";

type VerifiedContractsResponse = {
  code: number;
  message: string;
  result?: {
    data: Array<{ address: string; chainId: string; match: string; verifiedAt: string }>;
    nextPageCursor?: string;
  };
};

async function main() {
  const apiKey = process.env.BLOCKVISION_API_KEY;
  if (!apiKey) {
    throw new Error("BLOCKVISION_API_KEY is not set (see .env.example)");
  }

  const response = await fetch(API_URL, { headers: { "x-api-key": apiKey } });
  const body = (await response.json()) as VerifiedContractsResponse;

  if (!response.ok || body.code !== 0 || !body.result) {
    throw new Error(`BlockVision API error ${response.status}: ${body.message}`);
  }

  for (const contract of body.result.data) {
    console.log(`${contract.address}  ${contract.match}  ${contract.verifiedAt}`);
  }
  console.log(`${body.result.data.length} verified contract(s) listed`);
}

main().catch((error) => {
  console.error(error.message ?? error);
  process.exitCode = 1;
});
