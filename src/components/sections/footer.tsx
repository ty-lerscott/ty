const Footer = () => {
    return (
        <footer
            style={{
                backgroundColor: "#0d0d0d",
                borderTopColor: "rgba(216, 185, 121, 0.1)",
            }}
            className="border-t py-12 px-4"
            >
            <div className="max-w-5xl mx-auto text-center">
                <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm tracking-widest mb-4">
                    © {new Date().getFullYear()} ty.lerscott.com
                </p>

                <div className="flex items-center justify-center gap-6 text-sm">
                <a
                    href="#"
                    style={{ color: "rgba(216, 185, 121, 0.6)" }}
                    className="hover:text-[#d8b979] transition-colors font-mono"
                >
                    Substack
                </a>
                <span style={{ color: "rgba(216, 185, 121, 0.2)" }}>·</span>
                <a
                    href="#"
                    style={{ color: "rgba(216, 185, 121, 0.6)" }}
                    className="hover:text-[#d8b979] transition-colors font-mono"
                >
                    Contact
                </a>
                <span style={{ color: "rgba(216, 185, 121, 0.2)" }}>·</span>
                <a
                    href="#"
                    style={{ color: "rgba(216, 185, 121, 0.6)" }}
                    className="hover:text-[#d8b979] transition-colors font-mono"
                >
                    Archive
                </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer;