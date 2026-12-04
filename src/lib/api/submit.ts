/** POSTs a form to the configured enquiry endpoint (CMS inbox / email service). */
export async function submitEnquiry(formName: string, data: FormData): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_RFQ_ENDPOINT || "/api/rfq";
  data.set("formName", formName);
  const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Enquiry submit failed (${res.status})`);
}
