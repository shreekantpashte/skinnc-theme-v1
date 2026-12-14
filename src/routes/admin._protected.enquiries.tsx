import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getEnquiriesFn, getEnquiryNotesFn, addEnquiryNoteFn, getFollowUpsFn, scheduleFollowUpFn, updateFollowUpStatusFn } from "../server/admin";
import { Search, SlidersHorizontal, X, Eye, Calendar, Phone, Mail, User, Tag, FileText, MessageSquarePlus } from "lucide-react";

export const Route = createFileRoute("/admin/_protected/enquiries")({
  head: () => ({
    meta: [{ title: "Enquiries — SkinnĆ Admin" }],
  }),
  loader: async () => {
    const enquiries = await getEnquiriesFn();
    return { enquiries };
  },
  component: AdminEnquiries,
});

function AdminEnquiries() {
  const loaderData = Route.useLoaderData();
  const [enquiries, setEnquiries] = useState<any[]>(loaderData.enquiries || []);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedEnquiry, setSelectedEnquiry] = useState<any | null>(null);

  const [notes, setNotes] = useState<any[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  const [followUps, setFollowUps] = useState<any[]>([]);
  const [fupDate, setFupDate] = useState("");
  const [fupTime, setFupTime] = useState("");
  const [fupType, setFupType] = useState("Call");
  const [fupNotes, setFupNotes] = useState("");
  const [isSchedulingFup, setIsSchedulingFup] = useState(false);

  useEffect(() => {
    if (loaderData?.enquiries) {
      setEnquiries(loaderData.enquiries);
    }
  }, [loaderData]);

  useEffect(() => {
    if (selectedEnquiry) {
      getEnquiryNotesFn({ data: { enquiry_id: selectedEnquiry.id } })
        .then(setNotes)
        .catch(console.error);
      getFollowUpsFn({ data: { enquiry_id: selectedEnquiry.id } })
        .then(setFollowUps)
        .catch(console.error);
    } else {
      setNotes([]);
      setNewNote("");
      setFollowUps([]);
      setFupDate("");
      setFupTime("");
      setFupNotes("");
    }
  }, [selectedEnquiry]);

  const handleAddNote = async () => {
    if (!newNote.trim() || !selectedEnquiry) return;
    setIsSubmittingNote(true);
    try {
      const savedNote = await addEnquiryNoteFn({
        data: { enquiry_id: selectedEnquiry.id, note: newNote.trim() }
      });
      setNotes((prevNotes) => [savedNote, ...prevNotes]);
      setNewNote("");
    } catch (e) {
      console.error(e);
      alert("Failed to add remark");
    } finally {
      setIsSubmittingNote(false);
    }
  };

  const handleScheduleFollowUp = async () => {
    if (!fupDate || !fupTime || !selectedEnquiry) return;
    setIsSchedulingFup(true);
    try {
      const datetime = new Date(`${fupDate}T${fupTime}`).toISOString();
      const newFup = await scheduleFollowUpFn({
        data: {
          enquiry_id: selectedEnquiry.id,
          scheduled_at: datetime,
          type: fupType,
          notes: fupNotes.trim()
        }
      });
      setFollowUps((prev) => [newFup, ...prev]);
      setFupDate("");
      setFupTime("");
      setFupNotes("");
    } catch (e) {
      console.error(e);
      alert("Failed to schedule follow up");
    } finally {
      setIsSchedulingFup(false);
    }
  };

  const handleUpdateFupStatus = async (fupId: string, status: 'pending' | 'completed' | 'missed' | 'cancelled') => {
    try {
      const updated = await updateFollowUpStatusFn({
        data: { follow_up_id: fupId, status }
      });
      setFollowUps((prev) => prev.map(f => f.id === fupId ? updated : f));
    } catch (e) {
      console.error(e);
      alert("Failed to update status");
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "ALL" || e.status?.toLowerCase() === statusFilter.toLowerCase();
    const searchLower = search.toLowerCase();
    const matchesSearch =
      !search ||
      e.name?.toLowerCase().includes(searchLower) ||
      e.mobile?.includes(searchLower) ||
      e.enquiry_number?.toLowerCase().includes(searchLower) ||
      e.concern?.toLowerCase().includes(searchLower);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-serif text-[#3E3028] mb-1">Enquiries</h2>
          <p className="text-[#66574D] text-[0.9rem]">View and manage patient enquiries.</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#F9F6F0] p-4 rounded-md shadow-sm border border-[#D5CCBF]/60 mb-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A49688]" />
          <input
            type="text"
            placeholder="Search by name, mobile, enquiry no..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-[#D5CCBF] pl-10 pr-4 py-2 text-[#3E3028] text-[0.85rem] focus:outline-none focus:border-[#A49688]"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A49688] hover:text-[#3E3028]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-4 h-4 text-[#A49688] hidden md:block" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-[#D5CCBF] px-3 py-2 text-[#3E3028] text-[0.85rem] focus:outline-none focus:border-[#A49688]"
          >
            <option value="ALL">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="appointment_booked">Appointment Booked</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-[#F9F6F0] rounded-md shadow-sm border border-[#D5CCBF]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D5CCBF]/60 bg-[#E8E1D7]/40 text-[#66574D] text-[0.75rem] uppercase tracking-[0.1em]">
                <th className="py-3.5 px-4 font-medium">Enquiry No.</th>
                <th className="py-3.5 px-4 font-medium">Name</th>
                <th className="py-3.5 px-4 font-medium">Mobile</th>
                <th className="py-3.5 px-4 font-medium">Concern</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium">Source</th>
                <th className="py-3.5 px-4 font-medium">Date</th>
                <th className="py-3.5 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5CCBF]/40 text-[0.85rem] text-[#3E3028]">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-[#66574D]">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((e) => (
                  <tr key={e.id} className="hover:bg-[#E8E1D7]/20 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-[0.8rem] font-medium text-[#A49688]">{e.enquiry_number}</td>
                    <td className="py-3.5 px-4 font-medium">{e.name}</td>
                    <td className="py-3.5 px-4 text-[#66574D]">{e.mobile}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block bg-[#E8E1D7] text-[#3E3028] text-[0.75rem] px-2 py-0.5 rounded-xs font-medium">
                        {e.concern}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="capitalize text-[0.75rem] px-2.5 py-1 rounded-full font-medium border bg-[#3E3028]/5 border-[#D5CCBF] text-[#3E3028]">
                        {e.status || "new"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#66574D] uppercase text-[0.75rem] tracking-wider">{e.source || "website"}</td>
                    <td className="py-3.5 px-4 text-[#66574D]">
                      {e.created_at ? new Date(e.created_at).toLocaleDateString("en-IN") : "-"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedEnquiry(e)}
                        className="inline-flex items-center gap-1 text-[0.75rem] uppercase tracking-wider text-[#A49688] hover:text-[#3E3028] font-medium"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Details Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3E3028]/20 backdrop-blur-xs">
          <div className="bg-[#F9F6F0] border border-[#D5CCBF] w-full max-w-2xl rounded-md shadow-lg flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-[#D5CCBF]/60 flex items-center justify-between bg-[#E8E1D7]/30 shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-medium text-[#A49688]">{selectedEnquiry.enquiry_number}</span>
                <span className="capitalize text-[0.7rem] px-2 py-0.5 rounded-full font-medium bg-[#3E3028] text-[#F9F6F0]">
                  {selectedEnquiry.status || "new"}
                </span>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="text-[#66574D] hover:text-[#3E3028]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-6 overflow-y-auto">
              {/* Previous details remain here... */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#D5CCBF]/40 pb-6 shrink-0">
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.1em] text-[#A49688] flex items-center gap-1 font-medium mb-1">
                    <User className="w-3.5 h-3.5" /> Full Name
                  </label>
                  <p className="text-[#3E3028] font-medium">{selectedEnquiry.name}</p>
                </div>
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.1em] text-[#A49688] flex items-center gap-1 font-medium mb-1">
                    <Phone className="w-3.5 h-3.5" /> Mobile
                  </label>
                  <p className="text-[#3E3028]">{selectedEnquiry.mobile}</p>
                </div>
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.1em] text-[#A49688] flex items-center gap-1 font-medium mb-1">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </label>
                  <p className="text-[#3E3028]">{selectedEnquiry.email || "N/A"}</p>
                </div>
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.1em] text-[#A49688] flex items-center gap-1 font-medium mb-1">
                    <Tag className="w-3.5 h-3.5" /> Area of Concern
                  </label>
                  <p className="text-[#3E3028] font-medium">{selectedEnquiry.concern}</p>
                </div>
              </div>

              {/* ... Message Details ... */}

              {/* FOLLOW UPS SECTION */}
              <div className="shrink-0 border-b border-[#D5CCBF]/40 pb-6 flex flex-col gap-4">
                <label className="text-[0.85rem] uppercase tracking-[0.1em] text-[#3E3028] flex items-center gap-2 font-medium">
                  <Phone className="w-4 h-4" /> Follow-Ups
                </label>

                {/* Next Pending FUP highlighted */}
                {followUps.find(f => f.status === 'pending') && (
                  <div className="bg-[#E8E1D7]/40 border border-[#D5CCBF] p-3 rounded-sm flex items-center justify-between">
                    <div>
                      <h4 className="text-[0.7rem] uppercase tracking-wider text-[#A49688] font-medium">Next Scheduled</h4>
                      <p className="text-[#3E3028] text-[0.85rem] font-medium font-mono mt-0.5">
                        {new Date(followUps.find(f => f.status === 'pending').scheduled_at).toLocaleString("en-IN")} ({followUps.find(f => f.status === 'pending').type})
                      </p>
                    </div>
                  </div>
                )}

                {/* Form */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input type="date" value={fupDate} onChange={(e) => setFupDate(e.target.value)} className="border border-[#D5CCBF] px-3 py-2 text-[0.85rem]" />
                  <input type="time" value={fupTime} onChange={(e) => setFupTime(e.target.value)} className="border border-[#D5CCBF] px-3 py-2 text-[0.85rem]" />
                  <select value={fupType} onChange={(e) => setFupType(e.target.value)} className="border border-[#D5CCBF] px-3 py-2 text-[0.85rem]">
                    <option value="Call">Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Visit">Visit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <input type="text" placeholder="Notes (optional)..." value={fupNotes} onChange={(e)=>setFupNotes(e.target.value)} className="w-full border border-[#D5CCBF] px-3 py-2 text-[0.85rem]" />
                <div className="flex justify-end">
                  <button onClick={handleScheduleFollowUp} disabled={isSchedulingFup || !fupDate || !fupTime} className="bg-[#3E3028] text-white px-4 py-2 text-[0.7rem] uppercase tracking-wider disabled:opacity-50">
                    Schedule Follow-up
                  </button>
                </div>

                {/* List */}
                <div className="flex flex-col gap-2 mt-2">
                  {followUps.map(f => (
                    <div key={f.id} className="border border-[#D5CCBF] p-3 rounded-sm flex flex-col sm:flex-row justify-between gap-3 bg-white">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[0.85rem] font-medium text-[#3E3028]">{f.type}</span>
                          <span className={`text-[0.65rem] px-2 py-0.5 rounded-full uppercase tracking-wider font-medium
                            ${f.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              f.status === 'completed' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'}`}>
                            {f.status}
                          </span>
                        </div>
                        <p className="text-[0.75rem] text-[#66574D] font-mono">{new Date(f.scheduled_at).toLocaleString("en-IN")}</p>
                        {f.notes && <p className="text-[0.8rem] text-[#3E3028] mt-1">{f.notes}</p>}
                      </div>

                      {f.status === 'pending' && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={() => handleUpdateFupStatus(f.id, 'completed')} className="text-[0.7rem] uppercase border border-green-600 text-green-700 hover:bg-green-50 px-2 py-1 rounded-sm transition-colors">Complete</button>
                          <button onClick={() => handleUpdateFupStatus(f.id, 'cancelled')} className="text-[0.7rem] uppercase border border-gray-400 text-gray-600 hover:bg-gray-50 px-2 py-1 rounded-sm transition-colors">Cancel</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#E8E1D7]/20 border-t border-[#D5CCBF]/60 shrink-0 flex justify-end">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="border border-[#D5CCBF] text-[#3E3028] bg-white px-5 py-2 text-[0.75rem] uppercase tracking-wider font-medium hover:bg-[#E8E1D7] transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}