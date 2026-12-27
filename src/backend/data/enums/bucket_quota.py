from enum import Enum

# 1 Gigabyte in bytes
GB = 1_000_000_000

class BucketQuota(Enum):
    GB_1   = GB
    GB_10  = 10 * GB
    GB_50  = 50 * GB
    GB_100 = 100 * GB
