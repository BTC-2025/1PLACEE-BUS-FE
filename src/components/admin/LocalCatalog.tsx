"use client";

import { useEffect, useState } from "react";
import { listingHref, sellerCatalogUrl } from "@/lib/sellerListing";

type Product = { id: string; title: string; isApproved: boolean; isSuppressed: boolean };
type Details = {
  campaigns: Array<{id:string; kind:string; label:string; terms:string; expires:string}>;
  reviews: Array<{id:string; stars:number; service:number; comment:string; hidden:boolean}>;
};

async function manage<T>(data: Record<string, unknown>): Promise<T> {
  const response = await fetch(sellerCatalogUrl + "/local/manage", {
    method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(data)
  });
  if (!response.ok) throw Error((await response.json()).message || "Action failed");
  return response.json();
}

export function LocalCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState("");
  const [details, setDetails] = useState<Details>();
  const [kind, setKind] = useState("delivery");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (["localhost","127.0.0.1"].includes(location.hostname)) {
      manage<Product[]>({ action: "list" }).then(setProducts).catch(e => setError(e.message));
    }
  }, []);
  const product = products.find(p => p.id === selected);
  async function run(action: string, data = {}, id = selected) {
    setBusy(true);
    setError("");
    try {
      setDetails(await manage<Details>({action,id,...data}));
      if (action === "approve" || action === "suppress") {
        setProducts(rows => rows.map(p => p.id === id ? {...p,isApproved:action==="approve",isSuppressed:action==="suppress"} : p));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally { setBusy(false); }
  }
  if (!products.length && !error) return null;
  const input = "w-full rounded-lg border border-slate-200 bg-white p-2";
  return <fieldset disabled={busy} className="min-w-0 space-y-4 rounded-2xl border bg-white p-5 text-sm text-slate-800">
    <h3 className="font-bold">Local B2C listings</h3>
    <select className={input} value={selected} aria-label="Choose listing" onChange={e => {
      const id = e.target.value;
      setSelected(id);
      setDetails(undefined);
      if (id) void run("read",{},id);
    }}>
      <option value="">Choose a product</option>
      {products.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
    </select>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    {product && details && <>
      <div className="flex flex-wrap items-center gap-4">
        {product.isApproved && !product.isSuppressed ? <>
          <a className="text-blue-700 underline" href={listingHref(selected)}>Inspect listing</a>
          <button className="text-red-700" onClick={() => run("suppress")}>Suppress listing</button>
        </> : <button className="text-blue-700" onClick={() => run("approve")}>Approve and publish</button>}
      </div>
      <form key={selected+kind} className="grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-2" onSubmit={e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        void run("create",{...data,kind,end:new Date(String(data.end)).toISOString()});
      }}>
        <label>Placement<select className={input} value={kind} onChange={e => setKind(e.target.value)}>
          <option value="delivery">Delivery estimate</option><option value="ad">Sponsored product</option><option value="bank">Bank offer</option>
        </select></label>
        <label>Expiry (local time)<input required className={input} type="datetime-local" name="end" /></label>
        <label>{kind==="delivery"?"Delivery PIN":"Campaign name"}<input name="label" required maxLength={100} className={input} /></label>
        <label>{kind==="delivery"?"Calendar days (e.g. 2-4)":kind==="ad"?"Internal notes":"Offer terms"}<input name="terms" required maxLength={500} className={input} /></label>
        <button className="rounded-lg bg-blue-700 p-2 text-white">Approve and activate</button>
      </form>
      {details.campaigns.map(c => <div key={c.id} className="flex flex-wrap gap-3 border-b pb-2">
        <strong>{c.kind} · {c.label}</strong>{c.terms} · {new Date(c.expires).toLocaleString()}
        <button className="ml-auto text-red-700" onClick={() => run("disable",{target:c.id})}>Disable</button>
      </div>)}
      <h3 className="font-bold">Product reviews &amp; seller ratings ({details.reviews.length})</h3>
      {details.reviews.map(r => <div key={r.id} className="break-words border-t py-2">
        <strong>Product {r.stars}/5 · Seller {r.service}/5</strong>
        <p>{r.comment}</p>
        <button className="text-blue-700" onClick={() => run(r.hidden?"show":"hide",{target:r.id})}>{r.hidden?"Restore":"Hide review and ratings"}</button>
      </div>)}
    </>}
  </fieldset>;
}
