export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const { name, email, phone, interest, message } = req.body;

    console.log('--- New Inquiry Received (Vercel) ---');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Interest: ${interest}`);
    console.log(`Message: ${message}`);
    console.log('---------------------------');

    // In a real app, you would send an email (e.g., via Resend/SendGrid)
    // or save to a database (e.g., Supabase/Prisma) here.

    return res.status(200).json({
        success: true,
        message: 'Inquiry received successfully! Our representative will contact you soon.'
    });
}
