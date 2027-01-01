// Razorpay order creation — server side only.
// Activate after KYC approval by setting these Vercel environment variables:
//   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
// Never put the key secret in frontend code or in this repo.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return res.status(503).json({ error: 'Razorpay not activated yet' });
  }
  const amount = Number(req.body && req.body.amount); // rupees
  if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
    return res.status(400).json({ error: 'Invalid amount' });
  }
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
  const r = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
    body: JSON.stringify({
      amount: Math.round(amount * 100), // paise
      currency: 'INR',
      receipt: `nk_${Date.now()}`,
      notes: { source: 'nkmushrooms.vercel.app' },
    }),
  });
  const data = await r.json();
  if (!r.ok) return res.status(502).json({ error: 'Razorpay order failed' });
  return res.status(200).json({ order_id: data.id, amount: data.amount, currency: data.currency, key_id: keyId });
}
