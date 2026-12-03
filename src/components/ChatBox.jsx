import { useRef } from "react";
import { Modal } from "bootstrap";

// Tombol chat di sisi kiri layar. Saat diklik, tampil modal Bootstrap berisi form pesan.
export default function ChatBox() {
  const modalRef = useRef(null);
  const formRef = useRef(null);

  const kirimPesan = (e) => {
    e.preventDefault();
    const modal = Modal.getOrCreateInstance(modalRef.current);
    modal.hide();
    formRef.current.reset();
    alert("Terima kasih, pesan Anda sudah terkirim!");
  };

  return (
    <>
      <div className="chatbox">
        <button
          className="chat-bubble"
          type="button"
          data-bs-toggle="modal"
          data-bs-target="#dialogChat"
          aria-label="Chat"
        >
          <i className="fa-solid fa-message" />
        </button>
      </div>

      {/* Modal diletakkan di luar .chat supaya tidak tertutup backdrop */}
      <div className="modal fade" id="dialogChat" tabIndex="-1" aria-labelledby="titleChatModal" aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog">
          <div className="modal-content">
            <form ref={formRef} onSubmit={kirimPesan}>
              <div className="modal-header">
                <h5 className="modal-title chat-head" id="titleChatModal">
                  Silahkan berikan pesan disini!
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="fieldNamaChat" className="form-label">Nama</label>
                  <input type="text" className="form-control" id="fieldNamaChat" placeholder="Masukkan nama Anda" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="fieldEmailChat" className="form-label">Email</label>
                  <input type="email" className="form-control" id="fieldEmailChat" placeholder="nama@example.com" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="fieldPesanChat" className="form-label">Isi Pesan</label>
                  <textarea className="form-control" id="fieldPesanChat" rows="4" placeholder="Tuliskan pesan Anda di sini..." required />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">kirim pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
