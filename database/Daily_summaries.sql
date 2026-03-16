-- ตารางเก็บ snapshot ทุกครั้งที่กด Daily Summary
CREATE TABLE IF NOT EXISTS `Daily_summaries` (
  `id`           INT          NOT NULL AUTO_INCREMENT,
  `snapshot_at`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `summary_date` DATE         NOT NULL COMMENT 'วันที่ของข้อมูล (CURDATE ตอนกด)',
  `total_in`     INT          NOT NULL DEFAULT 0,
  `total_out`    INT          NOT NULL DEFAULT 0,
  `net_change`   INT          NOT NULL DEFAULT 0,
  `detail_json`  JSON         NULL     COMMENT 'รายละเอียดต่อสินค้า [{product_id, name, qty, in, out, net, is_low}]',
  `low_count`    INT          NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
