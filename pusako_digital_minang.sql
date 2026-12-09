-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 05 Des 2026 pada 15.58
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pusako_digital_minang`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `messages`
--

CREATE TABLE `messages` (
  `id` bigint(20) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `pesan` text NOT NULL,
  `tanggal` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `messages`
--

INSERT INTO `messages` (`id`, `nama`, `email`, `pesan`, `tanggal`) VALUES
(1, 'Penguji MySQL', 'uji.mysql.20261204@example.test', 'Tes penyimpanan pesan ke database MySQL.', '2026-12-04 11:30:59'),
(2, 'Pengunjung Uji', 'pengunjung@example.test', 'Tes pengiriman pesan dari website Pusako Digital Minang.', '2026-12-04 12:45:36'),
(3, 'Pengunjung Uji', 'pengunjung@example.test', 'Pengujian API kontak setelah pemeriksaan backend.', '2026-12-04 14:46:22'),
(4, 'Rahma', 'r43794209@gmail.com', 'semangat', '2026-12-05 20:46:16');

-- --------------------------------------------------------

--
-- Struktur dari tabel `quiz_scores`
--

CREATE TABLE `quiz_scores` (
  `id` bigint(20) NOT NULL,
  `user_id` bigint(20) NOT NULL,
  `nilai` int(11) NOT NULL,
  `jumlah_benar` int(11) NOT NULL,
  `jumlah_soal` int(11) NOT NULL,
  `tanggal` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`) VALUES
(1, 'Penguji MySQL', 'uji.mysql.20261204@example.test', '$2b$10$PvAr5./4vDPNH9u3llfDe.6vGbDjE2CmiYRqsRwMOdnJozx51cVQG'),
(2, 'Tes Validasi', 'tes.validasi.20261204@example.test', '$2b$10$.xWpXGXFX/74Xou03q6HoOC4.6OyBrJeNPXrn1ZeI32n1b2//5o3m'),
(3, 'Pengguna Uji Update', 'uji.berhasil.20261204@example.test', '$2b$10$ztcGG8K1E2VyvSSvqIVtReHXdiqCCI.dV6fIQrRSdHgcla3HK4O7O'),
(4, 'Rahma', 'r43794209@gmail.com', '$2b$10$olRLapsrcrbF9XC.a93iU.9TknsnJR7xDZqEaasjdXq7HUaM.5RZy'),
(5, 'Rahma', '123@gmail.com', '$2b$10$hXBTgH661otHMy0M1L2To.MnFZ4RrOBzg1fQa82w6yBfjYTrMaMCm');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `quiz_scores`
--
ALTER TABLE `quiz_scores`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_quiz_user` (`user_id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `messages`
--
ALTER TABLE `messages`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `quiz_scores`
--
ALTER TABLE `quiz_scores`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `quiz_scores`
--
ALTER TABLE `quiz_scores`
  ADD CONSTRAINT `fk_quiz_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
