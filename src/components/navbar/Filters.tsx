"use client";

import { useFilters } from "@/app/hooks/useFilters";
import {
  Button,
  Select,
  SelectItem,
  Slider,
  Spinner,
  Switch,
} from "@nextui-org/react";
import { useId, useState } from "react";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";

export default function Filters() {
  const {
    genderList,
    orderByList,
    filters,
    selectAge,
    selectGender,
    selectOrder,
    selectWithPhoto,
    isPending,
    totalCount,
  } = useFilters();
  const [isOpen, setIsOpen] = useState(false);
  const controlsId = useId();

  return (
    <div className="shadow-md">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-6 px-4 py-2 sm:px-6 lg:flex-nowrap">
        <div role="status" className="flex min-h-11 items-center gap-2 font-semibold text-secondary lg:text-xl">
          Results: {isPending ? <Spinner size="sm" color="secondary" /> : totalCount}
        </div>
        <Button
          className="min-h-11 lg:hidden"
          variant="bordered"
          startContent={<HiAdjustmentsHorizontal aria-hidden="true" className="size-5" />}
          aria-controls={controlsId}
          aria-expanded={isOpen}
          onPress={() => setIsOpen(!isOpen)}
        >
          Filters
        </Button>

        <div
          id={controlsId}
          className={`${isOpen ? "grid" : "hidden"} w-full min-w-0 grid-cols-1 gap-4 border-t pt-4 pb-2 sm:grid-cols-2 lg:grid lg:flex-1 lg:grid-cols-[auto_minmax(8rem,1fr)_auto_minmax(9rem,1fr)] lg:items-center lg:gap-6 lg:border-0 lg:py-0`}
        >
          <div className="flex items-center gap-2" role="group" aria-label="Gender">
            <span className="text-sm">Gender:</span>
            {genderList.map(({ icon: Icon, value }) => (
              <Button
                key={value}
                isIconOnly
                className="size-11"
                aria-label={value === "male" ? "Male" : "Female"}
                aria-pressed={filters.gender.includes(value)}
                color={filters.gender.includes(value) ? "secondary" : "default"}
                onPress={() => selectGender(value)}
              >
                <Icon aria-hidden="true" size={24} />
              </Button>
            ))}
          </div>
          <Slider
            label="Age range"
            color="secondary"
            size="sm"
            minValue={0}
            maxValue={20}
            defaultValue={filters.ageRange}
            onChangeEnd={(value) => selectAge(value as number[])}
          />
          <Switch
            className="min-h-11"
            color="secondary"
            size="sm"
            isSelected={filters.withPhoto}
            onChange={selectWithPhoto}
          >
            With photo
          </Switch>
          <Select
            size="sm"
            fullWidth
            label="Order By"
            variant="bordered"
            color="secondary"
            disallowEmptySelection
            selectedKeys={new Set([filters.orderBy])}
            onSelectionChange={selectOrder}
          >
            {orderByList.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </Select>
        </div>
      </div>
    </div>
  );
}
