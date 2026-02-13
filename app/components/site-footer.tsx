import Link from "next/link";

export function SiteFooter() {
  return (
    <footer id="footer" className="footer dark-background">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <Link href="/" className="logo d-flex align-items-center">
              <span className="sitename">Nguyễn Hùng SG</span>
            </Link>
            <div className="footer-contact pt-3">
              <p>Chủ sở chính:</p>
              <p>1C/6/3A Đường 22 Phường Phước Long B, Quận 9, Tp.Thủ Đức, Tp.HỒ Chí Minh</p>
              <p className="mt-3">
                <strong>Phone:</strong> <span>+84 96958158</span>
              </p>
              <p>
                <strong>Email:</strong> <span>phihung589@gmail.com</span>
              </p>
            </div>
            <div className="social-links d-flex mt-4">
              <a href="https://x.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-twitter-x" />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-facebook" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram" />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin" />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li>
                <Link href="/">Trang chủ</Link>
              </li>
              <li>
                <Link href="/about">Giới thiệu</Link>
              </li>
              <li>
                <Link href="/services">Lĩnh vực hoạt động</Link>
              </li>
              <li>
                <Link href="/projects">Dự án</Link>
              </li>
              <li>
                <Link href="/contact">Liên hệ</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container copyright text-center mt-4">
        <p>
          © <span>Copyright</span> <strong className="px-1 sitename">NguyenHungSG</strong>
          <span> All Rights Reserved</span>
        </p>
      </div>
    </footer>
  );
}
