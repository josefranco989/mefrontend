import Avatar from "components/Avatar";
import Button from "components/Button";
import { useState } from "react";
// import { createUseStyles, useTheme } from 'react-jss';
import theme from "styles/theme/theme";
// import { MeTokensTheme } from 'theme';
// import {
//   Breakpoints,
// formatAddress,
// formatNumber,
//   parseIpfsImage,
// } from 'utils/utils';
import { formatAddress, formatNumber } from "utilities/helpers";

import MeTokenColumn from "../MetokenColumn";
// import MeTokenInteractionColumn from './MeTokenInteractionColumn';
// import TVLColumn from './TVLColumn';
import { IRowContent, ITableRow } from "../types";
import TVLColumn from "../TvlColumn";
import { IconButton } from "@mui/material";
import { OpenInNew } from "@mui/icons-material";
import * as Styled from "./styles";
import Link from "next/link";

const RowContent: React.FC<IRowContent> = ({ column, row, showActions }) => {
  const ACTIVITY_COLORS: { [key: string]: string } = {
    Bought: theme.palette.green400,
    Spent: theme.palette.glass900,
    Sold: theme.palette.red400,
  };
  if (column.field === "metoken") {
    const { address, image, ownerName, symbol } = row[column.field];
    // TODO make changes here when complete types overhaul is done. image and ownerName is now out of the metoken object, inside selfIdProfile
    // const imageSrc = row?.image;

    const ownerNamev2 = row?.ownerName;
    return (
      <MeTokenColumn
        address={address}
        image={image ? image : ""}
        ownerName={ownerName ? ownerName : ownerNamev2}
        symbol={symbol}
      />
    );
  } else if (column.field === "tvl") {
    const { change, current } = row.metoken[column.field];
    return <TVLColumn change={change} tvl={current} />;
  } else if (column.image) {
    const { address, image, text } = row[column.field];
    const handledText = text.substr(0, 2) === "0x" ? formatAddress(text, null) : text;
    return (
      <Styled.ImageColumn>
        <Link href={`/profile/${address}`}>
          <Avatar address={address} height={32} image={image} width={32} />
        </Link>
        {column.cta ? (
          <Styled.RowText
            variant="ui_xs"
            onClick={() => row[column.field].onChange()}
            style={{ ...column.style, cursor: "pointer" }}
          >
            {handledText}
          </Styled.RowText>
        ) : (
          <Styled.RowText variant="ui_xs" style={{ ...column.style }}>
            {handledText}
          </Styled.RowText>
        )}
      </Styled.ImageColumn>
    );
  } else if (column.field === "tags") {
    const truncatedTags = row[column.field]?.filter((_: string, index: number) => index < 4);
    return (
      <Styled.Categories>
        {truncatedTags?.map((category: string, i: number) => (
          <Styled.Category key={`${category}-${i}`}>{category}</Styled.Category>
        ))}
        {row.metoken[column.field]?.length > 4 && <Styled.TagsMoreSpan>...</Styled.TagsMoreSpan>}
        {/* {row[column.field].map((category: string, i: number) => (
            <div className={styles.category} key={`${category}-${i}`}>
            {category}
            </div>
          ))} */}
      </Styled.Categories>
    );
  } else if (column.field === "activity") {
    return (
      <Styled.RowText variant="ui_xs" style={{ color: ACTIVITY_COLORS[row[column.field]] }}>
        {row[column.field]}
      </Styled.RowText>
    );
    // } else if (column.field === 'metoken interaction') {
    //   return <MeTokenInteractionColumn address="" owner="" />;
  } else if (column.field === "actions") {
    return (
      <Styled.Actions>
        {/* eslint-disable-next-line */}
        {row[column.field].map((action: any, i: number) => {
          if (action.image) {
            return (
              <IconButton
                key={`action-${i}`}
                style={{ opacity: showActions ? 1 : 0 }}
                onClick={() => action.onChange()}
              >
                <OpenInNew fontSize="small" />
              </IconButton>
            );
          } else {
            return (
              <Button
                variant="secondary"
                rounded
                onClick={() => action.onChange()}
                key={`action-${i}`}
                style={{ opacity: showActions ? 1 : 0, ...action.style }}
              >
                {action.text}
              </Button>
            );
          }
        })}
      </Styled.Actions>
    );
  }
  const val = row[column.field];
  return (
    <Styled.RowText variant="ui_xs" style={{ ...column.style }}>
      {typeof val === "number" ? `$${formatNumber(val)}` : val}
    </Styled.RowText>
  );
};

const TableRow: React.FC<ITableRow> = ({ columns, row }) => {
  const hasActions = !!columns.find(col => col.field === "actions");
  const [showActions, setShowActions] = useState(false);
  if (hasActions || row.cta) {
    return (
      <Styled.TableRow
        cta={!!row.cta}
        onClick={() => row.cta && row.cta()}
        onMouseOver={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        {columns.map((column, index) => (
          <td key={index} style={{ ...column.style }}>
            <RowContent column={column} row={row} showActions={showActions} />
          </td>
        ))}
      </Styled.TableRow>
    );
  } else {
    return (
      <Styled.TableRow cta={!!row.cta}>
        {columns.map((column, index) => (
          <td key={index} style={{ ...column.style }}>
            <RowContent column={column} row={row} />
          </td>
        ))}
      </Styled.TableRow>
    );
  }
};

export default TableRow;
